from rest_framework.routers import DefaultRouter

from savings_app.views import GoalEntryViewSet, GoalViewSet

router = DefaultRouter()
router.register('goals', GoalViewSet, basename='goal')
router.register('goal-entries', GoalEntryViewSet, basename='goal-entry')

urlpatterns = router.urls