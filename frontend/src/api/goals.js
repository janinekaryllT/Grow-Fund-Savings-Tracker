import { apiClient } from './client'

export function getGoals() {
  return apiClient('/goals/')
}

export function createGoal(details) {
  return apiClient('/goals/', { method: 'POST', data: details })
}
