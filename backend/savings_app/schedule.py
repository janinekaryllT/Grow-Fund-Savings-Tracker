from calendar import monthrange
from datetime import date, timedelta


def add_periods(start, frequency, count):
    if frequency == 'weekly':
        return start + timedelta(weeks=count)
    if frequency == 'biweekly':
        return start + timedelta(weeks=count * 2)

    months = start.month - 1 + count
    year = start.year + months // 12
    month = months % 12 + 1
    day = min(start.day, monthrange(year, month)[1])
    return date(year, month, day)