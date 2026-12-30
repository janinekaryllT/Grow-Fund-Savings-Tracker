import { apiClient } from './client'

export function getTransactions(page, budgetId) {
  const budgetFilter = budgetId ? `&budget=${budgetId}` : ''
  return apiClient(`/transactions/?page=${page}${budgetFilter}`)
}

export function createTransaction(details) {
  return apiClient('/transactions/', { method: 'POST', data: details })
}

export function updateTransaction(id, details) {
  return apiClient(`/transactions/${id}/`, { method: 'PATCH', data: details })
}

export function deleteTransaction(id) {
  return apiClient(`/transactions/${id}/`, { method: 'DELETE' })
}
