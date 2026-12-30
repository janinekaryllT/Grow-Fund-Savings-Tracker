from django.db import transaction
from django.db.models import RestrictedError
from rest_framework import serializers, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import APIException
from rest_framework.generics import get_object_or_404
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response

from savings_app.models import Budget, Category, Goal, GoalEntry, Transaction
from savings_app.serializers import (
    BudgetSerializer, CategorySerializer, DueSavingSerializer, GoalEntrySerializer,
    GoalSerializer, TransactionSerializer,
)

class AlreadyHandled(APIException):
    status_code = 409
    default_detail = 'This saving was already confirmed or skipped.'


class CategoryInUse(APIException):
    status_code = 409
    default_detail = 'This category is used by your expenses, so it can\'t be deleted.'


class HistoryPagination(PageNumberPagination):
    page_size = 5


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

    @action(detail=True, methods=['post'])
    @transaction.atomic
    def confirm(self, request, pk=None):
        goal, due_saving = self.get_due_saving(request)
        goal.entries.create(
            kind=GoalEntry.Kind.DEPOSIT,
            amount=due_saving.get('amount', goal.saving_amount),
            date=due_saving['due_date'],
        )
        goal.move_to_next_date()
        goal.save()
        return Response(self.get_serializer(goal).data)

    @action(detail=True, methods=['post'])
    @transaction.atomic
    def skip(self, request, pk=None):
        goal, due_saving = self.get_due_saving(request)
        goal.move_to_next_date()
        goal.save()
        return Response(self.get_serializer(goal).data)

    @action(detail=True, pagination_class=HistoryPagination)
    def entries(self, request, pk=None):
        entries = self.get_object().entries.order_by('-date', '-id')
        page = self.paginate_queryset(entries)
        return self.get_paginated_response(GoalEntrySerializer(page, many=True).data)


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

class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user).order_by('name')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def perform_destroy(self, instance):
        try:
            instance.delete()
        except RestrictedError:
            raise CategoryInUse()


class TransactionViewSet(viewsets.ModelViewSet):
    serializer_class = TransactionSerializer
    pagination_class = HistoryPagination

    def get_queryset(self):
        transactions = Transaction.objects.filter(user=self.request.user)
        budget_id = self.request.query_params.get('budget')
        if budget_id:
            budget = get_object_or_404(self.request.user.budgets, pk=budget_id)
            transactions = transactions.filter(date__range=(budget.start_date, budget.end_date))
        return transactions.select_related('category').order_by('-date', '-id')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class BudgetViewSet(viewsets.ModelViewSet):
    serializer_class = BudgetSerializer

    def get_queryset(self):
        return Budget.objects.filter(user=self.request.user).order_by('-start_date')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
