import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, render } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

import App from '../App'
import { AuthProvider } from '../contexts/AuthProvider'
import { NotificationProvider } from '../contexts/NotificationProvider'

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

export function showApp(path, answers) {
  vi.stubGlobal('fetch', vi.fn(async (url, { method }) => {
    const answer = answers[`${method} ${url.split('/api/v1')[1]}`]
    if (!answer) throw new Error('The pretend server is off')
    return new Response(JSON.stringify(answer.body), { status: answer.status })
  }))
  window.history.pushState({}, '', path)

  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </NotificationProvider>
    </QueryClientProvider>,
  )
}
