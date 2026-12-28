import { apiClient } from './client'

export function getCategories() {
  return apiClient('/categories/')
}

export function createCategory(details) {
  return apiClient('/categories/', { method: 'POST', data: details })
}
