import { apiClient } from './client'

export function getGoals() {
  return apiClient('/goals/')
}

export function getGoal(id) {
  return apiClient(`/goals/${id}/`)
}

export function createGoal(details) {
  return apiClient('/goals/', { method: 'POST', data: details })
}

export function updateGoal(id, details) {
  return apiClient(`/goals/${id}/`, { method: 'PATCH', data: details })
}

export function deleteGoal(id) {
  return apiClient(`/goals/${id}/`, { method: 'DELETE' })
}

export function confirmSaving(id, details) {
  return apiClient(`/goals/${id}/confirm/`, { method: 'POST', data: details })
}

export function skipSaving(id, details) {
  return apiClient(`/goals/${id}/skip/`, { method: 'POST', data: details })
}
