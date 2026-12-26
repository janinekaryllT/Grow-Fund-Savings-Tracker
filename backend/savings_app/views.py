from django.db import transaction
from rest_framework import serializers, viewsets

from savings_app.models import Goal, GoalEntry
from savings_app.serializers import GoalEntrySerializer, GoalSerializer


class GoalViewSet(viewsets.ModelViewSet):
    serializer_class = GoalSerializer

    def get_queryset(self):
        return Goal.objects.filter(user=self.request.user).order_by('id')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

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