import { Link } from 'react-router-dom'

import { GoalList } from '../components/GoalList'
import { useAuth } from '../hooks/useAuth'

export function HomePage() {
  const { user } = useAuth()
  const name = user?.first_name

  return (
    <>
      <h1 className="text-3xl font-bold">
        {name ? `Welcome to Grow Fund, ${name}` : 'Welcome to Grow Fund'}
      </h1>
      <div className="mt-6 mb-4 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">My goals</h2>
        <Link className="btn btn-primary" to="/goals/new">Add a goal</Link>
      </div>
      <GoalList />
    </>
  )
}
