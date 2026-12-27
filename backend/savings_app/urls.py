from rest_framework.routers import DefaultRouter

from savings_app.views import CategoryViewSet, GoalEntryViewSet, GoalViewSet

router = DefaultRouter()
router.register('goals', GoalViewSet, basename='goal')
router.register('goal-entries', GoalEntryViewSet, basename='goal-entry')
router.register('categories', CategoryViewSet, basename='category')

urlpatterns = router.urls