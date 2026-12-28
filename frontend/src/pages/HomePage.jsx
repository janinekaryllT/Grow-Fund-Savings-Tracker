import { useAuth } from '../hooks/useAuth'

export function HomePage() {
  const { user } = useAuth()
  const name = user?.first_name

  return (
    <>
      <h1 className="text-3xl font-bold">
        {name ? `Welcome to Grow Fund, ${name}` : 'Welcome to Grow Fund'}
      </h1>
      <h2 className="mt-6 text-2xl font-bold">My goals</h2>
    </>
  )
}
