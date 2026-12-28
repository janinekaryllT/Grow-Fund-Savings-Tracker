import { apiClient } from './client'

export function login({ email, password }) {
  return apiClient('/auth/login/', { method: 'POST', data: { email, password } })
}

export function register(details) {
  return apiClient('/auth/register/', { method: 'POST', data: details })
}

export function getMe() {
  return apiClient('/auth/me/')
}
