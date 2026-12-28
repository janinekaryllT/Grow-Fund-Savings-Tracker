import { useDeleteEntry } from '../hooks/useDeleteEntry'

export function DeleteEntry({ entry, onClose }) {
  const deleteEntry = useDeleteEntry(entry.id)

  return (
    <div className="mt-3 grid gap-3">
      {deleteEntry.error && <p className="alert alert-error" role="alert">{deleteEntry.error.message}</p>}
      <p>Delete this entry? You can't undo this.</p>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-error" type="button" onClick={() => deleteEntry.mutate()} disabled={deleteEntry.isPending}>Yes, delete</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
