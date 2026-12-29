import { useMoney } from '../hooks/useMoney'

export function GoalProgress({ goal }) {
  const money = useMoney(goal.currency)

  return (
    <>
      <p className="text-lg">
        <strong>{money(goal.saved_amount)}</strong> of {money(goal.target_amount)}
      </p>
      <progress className="progress progress-primary h-3" value={goal.percent_saved} max="100" aria-label={`${goal.name} progress`} />
      <p>{goal.is_complete ? 'Goal reached!' : `${goal.percent_saved}% saved`}</p>
    </>
  )
}
