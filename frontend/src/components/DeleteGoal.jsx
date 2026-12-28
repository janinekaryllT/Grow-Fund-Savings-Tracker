import { useState } from 'react'

import { useDeleteGoal } from '../hooks/useDeleteGoal'

export function DeleteGoal({ goal }) {
  const [isAsking, setIsAsking] = useState(false)
  const deleteGoal = useDeleteGoal(goal.id)

  function handleCancel() {
    setIsAsking(false)
    deleteGoal.reset()
  }

  if (!isAsking) {
    return (
      <button className="btn btn-outline btn-error self-start" type="button" onClick={() => setIsAsking(true)}>Delete goal</button>
    )
  }

  return (
    <div className="grid gap-3">
      {deleteGoal.error && <p className="alert alert-error" role="alert">{deleteGoal.error.message}</p>}
      <p className="wrap-anywhere">Delete <strong>{goal.name}</strong> and all its history? You can't undo this.</p>
      <div className="flex gap-3">
        <button className="btn btn-error" type="button" onClick={() => deleteGoal.mutate()} disabled={deleteGoal.isPending}>Yes, delete</button>
        <button className="btn" type="button" onClick={handleCancel} disabled={deleteGoal.isPending}>Cancel</button>
      </div>
    </div>
  )
}
