import { Link } from 'react-router-dom'

import { SettingsForm } from '../components/SettingsForm'
import { useAuth } from '../hooks/useAuth'

export function SettingsPage() {
  const { user, userError } = useAuth()

  return (
    <>
      <Link className="btn btn-sm btn-outline btn-primary mb-4" to="/">← Back to Home</Link>
      <h1 className="mb-6 text-3xl font-bold">Settings</h1>
      {!user && userError && <p className="alert alert-error" role="alert">{userError.message}</p>}
      {!user && !userError && <p role="status">Loading your settings...</p>}
      {user && <SettingsForm user={user} />}
    </>
  )
}
