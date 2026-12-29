import { Link } from 'react-router-dom'

import { GoalList } from '../components/GoalList'
import { useAuth } from '../hooks/useAuth'

export function HomePage() {
  const { user } = useAuth()
  const name = user?.first_name

  return (
    <>
      <h1 className="text-3xl font-bold">
        {name ? `Hello, ${name}` : 'Hello'} <span aria-hidden="true">👋</span>
      </h1>
      <p className="mt-2">Your dreams deserve a place to grow.</p>
      <div className="mt-6 mb-4 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">My goals</h2>
        <Link className="btn btn-primary" to="/goals/new">Add a goal</Link>
      </div>
      <GoalList />
    </>
  )
}
