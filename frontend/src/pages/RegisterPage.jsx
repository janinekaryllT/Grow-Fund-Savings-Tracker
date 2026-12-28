import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { currencies } from '../utils/currencies'

export function RegisterPage() {
  const { isLoggedIn, register } = useAuth()
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  if (isLoggedIn) return <Navigate to="/" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    setError('')
    setIsSending(true)
    try {
      await register({
        email: form.get('email'),
        password: form.get('password'),
        currency: form.get('currency'),
      })
    } catch (error) {
      setError(error.message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-base-200 p-4">
      <form className="card w-full max-w-sm bg-base-100" onSubmit={handleSubmit}>
        <div className="card-body gap-4">
          <h1 className="text-3xl font-bold">Create your account</h1>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <label>
            Email
            <input className="input mt-1 w-full text-base" name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password (at least 8 characters)
            <input className="input mt-1 w-full text-base" name="password" type="password" autoComplete="new-password" minLength="8" required />
          </label>
          <label>
            Currency
            <select className="select mt-1 w-full text-base" name="currency" defaultValue="" required>
              <option value="" disabled>Choose a currency</option>
              {currencies.map(({ code, name }) => (
                <option key={code} value={code}>{name} ({code})</option>
              ))}
            </select>
          </label>
          <button className="btn btn-primary" disabled={isSending}>
            {isSending ? 'Creating account...' : 'Create account'}
          </button>
          <p>Already have an account? <Link className="link" to="/login">Log in</Link></p>
        </div>
      </form>
    </main>
  )
}
