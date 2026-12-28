import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from './tokens'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1'

let refreshPromise = null
let onSessionEnd = () => {}

export function setOnSessionEnd(callback) {
  onSessionEnd = callback
}

function getErrorMessage(body) {
  const error = body?.detail ?? Object.values(body ?? {})[0]
  const message = Array.isArray(error) ? error[0] : error
  return message ?? 'Something went wrong. Please try again.'
}

async function sendRequest(path, method, data) {
  const headers = { 'Content-Type': 'application/json' }
  const token = getAccessToken()
  if (token) headers.Authorization = `Bearer ${token}`

  try {
    return await fetch(`${BASE_URL}${path}`, { method, headers, body: JSON.stringify(data) })
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.")
  }
}

async function refreshTokens() {
  const refresh = getRefreshToken()
  const response = await sendRequest('/auth/token/refresh/', 'POST', { refresh })
  const body = await response.json().catch(() => null)
  if (getRefreshToken() !== refresh) return false

  if (response.ok) {
    saveTokens(body)
    return true
  }
  if (response.status < 500) {
    clearTokens()
    onSessionEnd()
  }
  return false
}

export async function apiClient(path, { method = 'GET', data } = {}) {
  let response = await sendRequest(path, method, data)

  if (response.status === 401 && getRefreshToken()) {
    refreshPromise ??= refreshTokens().finally(() => {
      refreshPromise = null
    })
    if (await refreshPromise) response = await sendRequest(path, method, data)
  }

  const body = await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error(getErrorMessage(body))
    error.status = response.status
    throw error
  }
  return body
}
