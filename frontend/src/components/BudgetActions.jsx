import { useState } from 'react'
import { Link } from 'react-router-dom'

import { DeleteBudget } from './DeleteBudget'
import { EditBudgetForm } from './EditBudgetForm'

export function BudgetActions({ budget, hasLink = true }) {
  const [openPart, setOpenPart] = useState(null)
  const close = () => setOpenPart(null)

  if (openPart === 'edit') return <EditBudgetForm budget={budget} onClose={close} />
  if (openPart === 'delete') return <DeleteBudget budget={budget} onClose={close} />

  return (
    <div className="mt-2 flex flex-wrap gap-3">
      {hasLink && <Link className="btn btn-sm" to={`/money/budgets/${budget.id}`}>See expenses</Link>}
      <button className="btn btn-sm" type="button" onClick={() => setOpenPart('edit')}>Edit</button>
      <button className="btn btn-sm" type="button" onClick={() => setOpenPart('delete')}>Delete</button>
    </div>
  )
}
