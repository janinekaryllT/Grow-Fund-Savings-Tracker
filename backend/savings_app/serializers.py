from rest_framework import serializers

from savings_app.models import Goal


class GoalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Goal
        fields = [
            'id', 'name', 'target_amount', 'target_date', 'notes',
            'priority', 'color', 'saving_amount', 'frequency',
            'next_saving_date',
        ]

    def validate_target_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Target amount must be more than zero.')
        return value

    def validate_saving_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Saving amount must be more than zero.')
        return value