import { apiClient } from './client'

export function login({ email, password }) {
  return apiClient('/auth/login/', { method: 'POST', data: { email, password } })
}

export function register(details) {
  return apiClient('/auth/register/', { method: 'POST', data: details })
}

export function forgotPassword(email) {
  return apiClient('/auth/password/forgot/', { method: 'POST', data: { email } })
}

export function resetPassword(details) {
  return apiClient('/auth/password/reset/', { method: 'POST', data: details })
}

export function getMe() {
  return apiClient('/auth/me/')
}

export function updateMe(details) {
  return apiClient('/auth/me/', { method: 'PATCH', data: details })
}
