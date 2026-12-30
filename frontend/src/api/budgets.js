import { apiClient } from './client'

export function getBudgets() {
  return apiClient('/budgets/')
}

export function createBudget(details) {
  return apiClient('/budgets/', { method: 'POST', data: details })
}

export function updateBudget(id, details) {
  return apiClient(`/budgets/${id}/`, { method: 'PATCH', data: details })
}

export function deleteBudget(id) {
  return apiClient(`/budgets/${id}/`, { method: 'DELETE' })
}
