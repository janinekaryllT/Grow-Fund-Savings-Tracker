import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useState } from 'react'

import * as authApi from '../api/auth'
import { setOnSessionEnd } from '../api/client'
import { clearTokens, getRefreshToken, saveTokens } from '../api/tokens'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [isLoggedIn, setIsLoggedIn] = useState(() => getRefreshToken() !== null)

  const { data: user = null } = useQuery({
    queryKey: ['me'],
    queryFn: authApi.getMe,
    enabled: isLoggedIn,
  })

  const logout = useCallback(() => {
    clearTokens()
    queryClient.clear()
    setIsLoggedIn(false)
  }, [queryClient])

  useEffect(() => {
    setOnSessionEnd(logout)
  }, [logout])

  async function login(details) {
    const tokens = await authApi.login(details)
    saveTokens(tokens)
    setIsLoggedIn(true)
  }

  async function register(details) {
    await authApi.register(details)
    await login(details)
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
