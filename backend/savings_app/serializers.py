from rest_framework import serializers
from datetime import timedelta
from decimal import Decimal
from django.utils import timezone
from savings_app.models import Goal, GoalEntry


class GoalSerializer(serializers.ModelSerializer):
    saved_amount = serializers.DecimalField(max_digits=None, decimal_places=2, read_only=True)
    remaining_amount = serializers.DecimalField(max_digits=None, decimal_places=2, read_only=True)
    amount_needed = serializers.DecimalField(max_digits=None, decimal_places=2, read_only=True)

    class Meta:
        model = Goal
        fields = [
            'id', 'name', 'target_amount', 'target_date', 'notes',
            'priority', 'color', 'saving_amount', 'frequency',
            'next_saving_date', 'saved_amount', 'remaining_amount', 
            'percent_saved', 'estimated_finish_date', 'amount_needed', 
            'is_complete',
        ]

    def validate_target_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Target amount must be more than zero.')
        return value

    def validate_saving_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Saving amount must be more than zero.')
        return value

class GoalEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = GoalEntry
        fields = ['id', 'goal', 'kind', 'amount', 'date']

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Amount must be more than zero.')
        return value

    def validate_goal(self, value):
        if value.user != self.context['request'].user:
            raise serializers.ValidationError('Goal not found.')
        return value

    def validate_date(self, value):
        latest = timezone.now().date() + timedelta(days=1)
        if value > latest:
            raise serializers.ValidationError('Date can\'t be in the future.')
        return value

class DueSavingSerializer(serializers.Serializer):
    due_date = serializers.DateField()
    amount = serializers.DecimalField(
        max_digits=12, decimal_places=2, min_value=Decimal('0.01'), required=False,
    )

    def validate_due_date(self, value):
        latest = timezone.now().date() + timedelta(days=1)
        if value > latest:
            raise serializers.ValidationError('This saving isn\'t due yet.')
        return value