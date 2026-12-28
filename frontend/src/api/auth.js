import { apiClient } from './client'

export function login({ email, password }) {
  return apiClient('/auth/login/', { method: 'POST', data: { email, password } })
}

export function register({ email, password, currency }) {
  return apiClient('/auth/register/', { method: 'POST', data: { email, password, currency } })
}

export function getMe() {
  return apiClient('/auth/me/')
}
