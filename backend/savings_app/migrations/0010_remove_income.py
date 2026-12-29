from django.db import migrations


def delete_income(apps, schema_editor):
    Category = apps.get_model('savings_app', 'Category')
    Transaction = apps.get_model('savings_app', 'Transaction')
    Transaction.objects.filter(category__kind='income').delete()
    Category.objects.filter(kind='income').delete()


class Migration(migrations.Migration):

    dependencies = [
        ('savings_app', '0009_budget'),
    ]

    operations = [
        migrations.RunPython(delete_income),
        migrations.RemoveField(
            model_name='category',
            name='kind',
        ),
    ]
