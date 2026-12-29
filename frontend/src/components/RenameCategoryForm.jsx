import { useUpdateCategory } from '../hooks/useUpdateCategory'

export function RenameCategoryForm({ category, onClose }) {
  const updateCategory = useUpdateCategory(category.id)

  function handleSubmit(event) {
    event.preventDefault()
    const name = new FormData(event.target).get('name')
    updateCategory.mutate({ name }, { onSuccess: onClose })
  }

  return (
    <form className="mt-3 grid gap-3" onSubmit={handleSubmit}>
      {updateCategory.error && <p className="alert alert-error" role="alert">{updateCategory.error.message}</p>}
      <label>
        Category name
        <input className="input mt-1 w-full text-base" name="name" maxLength="50" defaultValue={category.name} required />
      </label>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-primary" disabled={updateCategory.isPending}>Save</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}
