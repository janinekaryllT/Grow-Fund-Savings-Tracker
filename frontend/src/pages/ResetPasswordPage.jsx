import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { resetPassword } from '../api/auth'
import { useAuth } from '../hooks/useAuth'
import { useNotification } from '../hooks/useNotification'

export function ResetPasswordPage() {
  const { userId, token } = useParams()
  const { logout } = useAuth()
  const notify = useNotification()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const password = new FormData(event.target).get('password')
    setError('')
    setIsSending(true)
    try {
      await resetPassword({ user_id: userId, token, password })
      logout()
      notify('Your password was changed. Please log in.')
      navigate('/login')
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
          <h1 className="text-3xl font-bold">New password</h1>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <label>
            New password (at least 8 characters)
            <input className="input mt-1 w-full text-base" name="password" type="password" autoComplete="new-password" minLength="8" required />
          </label>
          <button className="btn btn-primary" disabled={isSending}>
            {isSending ? 'Saving...' : 'Save password'}
          </button>
          <p><Link className="link" to="/forgot-password">Ask for a new link</Link></p>
        </div>
      </form>
    </main>
  )
}
