import { useAuth } from '../hooks/useAuth'

export function HomePage() {
  const { user, logout } = useAuth()
  const name = user?.first_name

  return (
    <main className="min-h-screen bg-base-200 p-8">
      <h1 className="text-3xl font-bold">
        {name ? `Welcome to Grow Fund, ${name}` : 'Welcome to Grow Fund'}
      </h1>
      <h2 className="mt-6 text-2xl font-bold">My goals</h2>
      <button className="btn btn-primary mt-4" onClick={logout}>
        Log out
      </button>
    </main>
  )
}
