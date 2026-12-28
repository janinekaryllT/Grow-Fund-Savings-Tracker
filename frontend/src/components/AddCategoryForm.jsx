import { useCreateCategory } from '../hooks/useCreateCategory'
import { useNotification } from '../hooks/useNotification'

export function AddCategoryForm({ kind }) {
  const createCategory = useCreateCategory()
  const notify = useNotification()

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.target
    const name = new FormData(form).get('name')

    createCategory.mutate({ name, kind }, {
      onSuccess: (category) => {
        notify(`${category.name} was added.`)
        form.reset()
      },
    })
  }

  return (
    <form className="grid gap-3" onSubmit={handleSubmit}>
      {createCategory.error && <p className="alert alert-error" role="alert">{createCategory.error.message}</p>}
      <label>
        New {kind} category
        <input className="input mt-1 w-full text-base" name="name" maxLength="50" required />
      </label>
      <button className="btn btn-primary justify-self-start" disabled={createCategory.isPending}>Add</button>
    </form>
  )
}
