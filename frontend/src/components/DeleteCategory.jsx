import { useDeleteCategory } from '../hooks/useDeleteCategory'

export function DeleteCategory({ category, onClose }) {
  const deleteCategory = useDeleteCategory(category.id)

  return (
    <div className="mt-3 grid gap-3">
      {deleteCategory.error && <p className="alert alert-error" role="alert">{deleteCategory.error.message}</p>}
      <p>Delete this category? You can't undo this.</p>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-error" type="button" onClick={() => deleteCategory.mutate()} disabled={deleteCategory.isPending}>Yes, delete</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
