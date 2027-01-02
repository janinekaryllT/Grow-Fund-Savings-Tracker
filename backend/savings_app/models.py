from django.db import models
from django.conf import settings
from decimal import Decimal, ROUND_UP
from math import ceil

from savings_app.schedule import add_periods, count_saving_dates

# Create your models here.
class Goal(models.Model):
    class Priority(models.TextChoices):
        HIGH = 'high', 'High'
        MEDIUM = 'medium', 'Medium'
        LOW = 'low', 'Low'

    class Frequency(models.TextChoices):
        WEEKLY = 'weekly', 'Weekly'
        BIWEEKLY = 'biweekly', 'Every 2 weeks'
        MONTHLY = 'monthly', 'Monthly'

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='goals',
    )
    name = models.CharField(max_length=100)
    target_amount = models.DecimalField(max_digits=12, decimal_places=2)
    target_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
    priority = models.CharField(
        max_length=6,
        choices=Priority.choices,
        default=Priority.MEDIUM,
    )
    color = models.CharField(max_length=7, default='#2E7D32')
    currency = models.CharField(max_length=3, blank=True)

    saving_amount = models.DecimalField(max_digits=12, decimal_places=2)
    frequency = models.CharField(
        max_length=8,
        choices=Frequency.choices,
    )
    next_saving_date = models.DateField()
    saving_day = models.PositiveSmallIntegerField(null=True, blank=True)

    def __str__(self):
        return self.name

    @property
    def saved_amount(self):
        total = Decimal('0')
        for entry in self.entries.all():
            if entry.kind == GoalEntry.Kind.DEPOSIT:
                total += entry.amount
            else:
                total -= entry.amount
        return total

    @property
    def remaining_amount(self):
        return max(self.target_amount - self.saved_amount, Decimal('0'))

    @property
    def percent_saved(self):
        percent = int(self.saved_amount / self.target_amount * 100)
        return min(percent, 100)

    @property
    def estimated_finish_date(self):
        if self.remaining_amount == 0:
            return None

        saves_needed = ceil(self.remaining_amount / self.saving_amount)
        try:
            return add_periods(self.next_saving_date, self.frequency, saves_needed - 1, self.saving_day)
        except (OverflowError, ValueError):
            return None

    @property
    def amount_needed(self):
        if self.target_date is None or self.remaining_amount == 0:
            return None

        dates_left = count_saving_dates(self.next_saving_date, self.frequency, self.target_date, self.saving_day)
        amount = self.remaining_amount / max(dates_left, 1)
        return amount.quantize(Decimal('0.01'), rounding=ROUND_UP)

    @property
    def is_complete(self):
        return self.remaining_amount == 0

    def move_to_next_date(self):
        if self.saving_day is None:
            self.saving_day = self.next_saving_date.day
        self.next_saving_date = add_periods(
            self.next_saving_date, self.frequency, 1, self.saving_day,
        )

class GoalEntry(models.Model):
    class Kind(models.TextChoices):
        DEPOSIT = 'deposit', 'Deposit'
        WITHDRAWAL = 'withdrawal', 'Withdrawal'

    goal = models.ForeignKey(
        Goal,
        on_delete=models.CASCADE,
        related_name='entries',
    )
    kind = models.CharField(max_length=10, choices=Kind.choices)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField()

    def __str__(self):
        return f'{self.kind} {self.amount}'

class Category(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='categories',
    )
    name = models.CharField(max_length=50)

    def __str__(self):
        return self.name


class Transaction(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='transactions',
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.RESTRICT,
        related_name='transactions',
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField()
    description = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f'{self.category} {self.amount}'


class Budget(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='budgets',
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=3, blank=True)
    start_date = models.DateField()
    end_date = models.DateField()

    def __str__(self):
        return f'{self.amount} from {self.start_date} to {self.end_date}'

    @property
    def spent_amount(self):
        expenses = self.user.transactions.filter(date__range=(self.start_date, self.end_date))
        return expenses.aggregate(total=models.Sum('amount', default=Decimal('0')))['total']

    @property
    def remaining_amount(self):
        return self.amount - self.spent_amount

    @property
    def percent_spent(self):
        return int(self.spent_amount / self.amount * 100)


class Debt(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='debts',
    )
    name = models.CharField(max_length=100)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=3, blank=True)
    due_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
    priority = models.CharField(
        max_length=6,
        choices=Goal.Priority.choices,
        default=Goal.Priority.MEDIUM,
    )

    payment_amount = models.DecimalField(max_digits=12, decimal_places=2)
    frequency = models.CharField(
        max_length=8,
        choices=Goal.Frequency.choices,
    )
    next_payment_date = models.DateField()
    payment_day = models.PositiveSmallIntegerField(null=True, blank=True)

    def __str__(self):
        return self.name


class DebtPayment(models.Model):
    debt = models.ForeignKey(
        Debt,
        on_delete=models.CASCADE,
        related_name='payments',
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField()

    def __str__(self):
        return f'{self.debt} {self.amount}'
