import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'

export function LoginPage() {
  const { isLoggedIn, login } = useAuth()
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  if (isLoggedIn) return <Navigate to="/" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    setError('')
    setIsSending(true)
    try {
      await login({ email: form.get('email'), password: form.get('password') })
    } catch (error) {
      setError(error.status === 401 ? 'Wrong email or password.' : error.message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-base-200 p-4">
      <form className="card w-full max-w-sm bg-base-100" onSubmit={handleSubmit}>
        <div className="card-body gap-4">
          <h1 className="text-3xl font-bold">Grow Fund</h1>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <label>
            Email
            <input className="input mt-1 w-full text-base" name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input className="input mt-1 w-full text-base" name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className="btn btn-primary" disabled={isSending}>
            {isSending ? 'Logging in...' : 'Log in'}
          </button>
          <p><Link className="link" to="/forgot-password">Forgot password?</Link></p>
          <p>No account yet? <Link className="link" to="/register">Create one</Link></p>
        </div>
      </form>
    </main>
  )
}
