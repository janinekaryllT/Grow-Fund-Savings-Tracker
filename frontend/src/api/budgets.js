import { apiClient } from './client'

export function getBudgets() {
  return apiClient('/budgets/')
}

export function createBudget(details) {
  return apiClient('/budgets/', { method: 'POST', data: details })
}
