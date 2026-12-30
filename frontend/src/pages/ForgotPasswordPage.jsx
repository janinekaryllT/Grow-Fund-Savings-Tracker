import { useState } from 'react'
import { Link } from 'react-router-dom'

import { forgotPassword } from '../api/auth'

export function ForgotPasswordPage() {
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    setError('')
    setIsSending(true)
    try {
      await forgotPassword(form.get('email'))
      setIsSent(true)
    } catch (error) {
      setError(error.status === 429 ? 'Too many tries. Please try again in an hour.' : error.message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-base-200 p-4">
      <form className="card w-full max-w-sm bg-base-100" onSubmit={handleSubmit}>
        <div className="card-body gap-4">
          <h1 className="text-3xl font-bold">Forgot password</h1>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          {isSent ? (
            <p role="status">If this email has an account, we sent a link to it. Check your inbox and your spam folder. The link works for 1 hour.</p>
          ) : (
            <>
              <p>Enter your email and we will send you a link to choose a new password.</p>
              <label>
                Email
                <input className="input mt-1 w-full text-base" name="email" type="email" autoComplete="email" required />
              </label>
              <button className="btn btn-primary" disabled={isSending}>
                {isSending ? 'Sending...' : 'Send link'}
              </button>
            </>
          )}
          <p><Link className="link" to="/login">Back to log in</Link></p>
        </div>
      </form>
    </main>
  )
}
