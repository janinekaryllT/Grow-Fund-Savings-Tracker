import { apiClient } from './client'

export function createEntry(details) {
  return apiClient('/goal-entries/', { method: 'POST', data: details })
}
