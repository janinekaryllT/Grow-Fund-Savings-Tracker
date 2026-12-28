import { apiClient } from './client'

export function getGoalEntries(goalId) {
  return apiClient(`/goals/${goalId}/entries/`)
}

export function createEntry(details) {
  return apiClient('/goal-entries/', { method: 'POST', data: details })
}
