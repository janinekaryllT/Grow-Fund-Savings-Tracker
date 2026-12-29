import { apiClient } from './client'

export function getCategories() {
  return apiClient('/categories/')
}

export function createCategory(details) {
  return apiClient('/categories/', { method: 'POST', data: details })
}

export function updateCategory(id, details) {
  return apiClient(`/categories/${id}/`, { method: 'PATCH', data: details })
}

export function deleteCategory(id) {
  return apiClient(`/categories/${id}/`, { method: 'DELETE' })
}
