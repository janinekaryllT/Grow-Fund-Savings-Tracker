import { apiClient } from './client'

export function getTransactions() {
  return apiClient('/transactions/')
}

export function createTransaction(details) {
  return apiClient('/transactions/', { method: 'POST', data: details })
}
