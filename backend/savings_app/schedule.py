from calendar import monthrange
from datetime import date, timedelta


def add_periods(start, frequency, count, saving_day=None):
    if frequency == 'weekly':
        return start + timedelta(weeks=count)
    if frequency == 'biweekly':
        return start + timedelta(weeks=count * 2)

    months = start.month - 1 + count
    year = start.year + months // 12
    month = months % 12 + 1
    day = min(saving_day or start.day, monthrange(year, month)[1])
    return date(year, month, day)

def count_saving_dates(start, frequency, end, saving_day=None):
    if end < start:
        return 0
    if frequency == 'weekly':
        return (end - start).days // 7 + 1
    if frequency == 'biweekly':
        return (end - start).days // 14 + 1

    months = (end.year - start.year) * 12 + end.month - start.month
    if add_periods(start, frequency, months, saving_day) > end:
        months -= 1
    return months + 1