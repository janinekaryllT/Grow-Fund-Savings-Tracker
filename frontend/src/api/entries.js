import { apiClient } from './client'

export function getGoalEntries(goalId) {
  return apiClient(`/goals/${goalId}/entries/`)
}

export function createEntry(details) {
  return apiClient('/goal-entries/', { method: 'POST', data: details })
}

export function updateEntry(id, details) {
  return apiClient(`/goal-entries/${id}/`, { method: 'PATCH', data: details })
}

export function deleteEntry(id) {
  return apiClient(`/goal-entries/${id}/`, { method: 'DELETE' })
}
