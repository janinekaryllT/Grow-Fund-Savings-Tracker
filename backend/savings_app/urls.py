from rest_framework.routers import DefaultRouter

from savings_app.views import (
    BudgetViewSet, CategoryViewSet, GoalEntryViewSet, GoalViewSet, TransactionViewSet,
)

router = DefaultRouter()
router.register('goals', GoalViewSet, basename='goal')
router.register('goal-entries', GoalEntryViewSet, basename='goal-entry')
router.register('categories', CategoryViewSet, basename='category')
router.register('transactions', TransactionViewSet, basename='transaction')
router.register('budgets', BudgetViewSet, basename='budget')

urlpatterns = router.urls