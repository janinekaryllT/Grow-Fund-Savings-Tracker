import { apiClient } from './client'

export function getGoals() {
  return apiClient('/goals/')
}
