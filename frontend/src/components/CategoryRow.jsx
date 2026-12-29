import { useState } from 'react'

import { DeleteCategory } from './DeleteCategory'
import { RenameCategoryForm } from './RenameCategoryForm'

export function CategoryRow({ category }) {
  const [openPart, setOpenPart] = useState(null)
  const close = () => setOpenPart(null)

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-4">
        <span className="font-bold wrap-anywhere">{category.name}</span>
        {!openPart && (
          <div className="flex shrink-0 gap-3">
            <button className="btn btn-sm" type="button" onClick={() => setOpenPart('rename')}>Rename</button>
            <button className="btn btn-sm" type="button" onClick={() => setOpenPart('delete')}>Delete</button>
          </div>
        )}
      </div>
      {openPart === 'rename' && <RenameCategoryForm category={category} onClose={close} />}
      {openPart === 'delete' && <DeleteCategory category={category} onClose={close} />}
    </li>
  )
}
