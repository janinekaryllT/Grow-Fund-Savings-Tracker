import { useAuth } from '../hooks/useAuth'

export function HomePage() {
  const { user, logout } = useAuth()

  return (
    <main className="min-h-screen bg-base-200 p-8">
      <h1 className="text-3xl font-bold">My goals</h1>
      <p className="mt-2">You are logged in as {user?.email}</p>
      <button className="btn btn-primary mt-4" onClick={logout}>
        Log out
      </button>
    </main>
  )
}
