from django.db import transaction
from rest_framework import serializers, viewsets
from rest_framework.exceptions import APIException
from rest_framework.generics import get_object_or_404

from savings_app.models import Goal, GoalEntry
from savings_app.serializers import DueSavingSerializer, GoalEntrySerializer, GoalSerializer


class AlreadyHandled(APIException):
    status_code = 409
    default_detail = 'This saving was already confirmed or skipped.'


class GoalViewSet(viewsets.ModelViewSet):
    serializer_class = GoalSerializer

    def get_queryset(self):
        return Goal.objects.filter(user=self.request.user).order_by('id')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        old_date = serializer.instance.next_saving_date
        old_frequency = serializer.instance.frequency
        goal = serializer.save()
        if goal.next_saving_date != old_date or goal.frequency != old_frequency:
            goal.saving_day = None
            goal.save()

    def get_due_saving(self, request):
        goal = get_object_or_404(self.get_queryset().select_for_update(), pk=self.kwargs['pk'])
        serializer = DueSavingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        due_saving = serializer.validated_data
        if due_saving['due_date'] != goal.next_saving_date:
            raise AlreadyHandled()
        return goal, due_saving

class GoalEntryViewSet(viewsets.ModelViewSet):
    serializer_class = GoalEntrySerializer

    def get_queryset(self):
        return GoalEntry.objects.filter(goal__user=self.request.user).order_by('-date', '-id')

    def check_saved_amount(self, goal):
        if goal.saved_amount < 0:
            raise serializers.ValidationError('You can\'t take out more than you have saved.')

    @transaction.atomic
    def perform_create(self, serializer):
        entry = serializer.save()
        self.check_saved_amount(entry.goal)

    @transaction.atomic
    def perform_update(self, serializer):
        old_goal = serializer.instance.goal
        entry = serializer.save()
        self.check_saved_amount(old_goal)
        self.check_saved_amount(entry.goal)

    @transaction.atomic
    def perform_destroy(self, instance):
        goal = instance.goal
        instance.delete()
        self.check_saved_amount(goal)