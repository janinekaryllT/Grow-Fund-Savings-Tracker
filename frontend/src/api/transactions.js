import { apiClient } from './client'

export function getTransactions(page) {
  return apiClient(`/transactions/?page=${page}`)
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
