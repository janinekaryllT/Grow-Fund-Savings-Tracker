import { useState } from 'react'

import { DeleteBudget } from './DeleteBudget'
import { EditBudgetForm } from './EditBudgetForm'

export function BudgetActions({ budget }) {
  const [openPart, setOpenPart] = useState(null)
  const close = () => setOpenPart(null)

  if (openPart === 'edit') return <EditBudgetForm budget={budget} onClose={close} />
  if (openPart === 'delete') return <DeleteBudget budget={budget} onClose={close} />

  return (
    <div className="mt-2 flex gap-3">
      <button className="btn btn-sm" type="button" onClick={() => setOpenPart('edit')}>Edit</button>
      <button className="btn btn-sm" type="button" onClick={() => setOpenPart('delete')}>Delete</button>
    </div>
  )
}
