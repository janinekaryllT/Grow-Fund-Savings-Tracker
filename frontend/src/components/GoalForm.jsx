import { Link } from 'react-router-dom'

import { getToday } from '../utils/dates'

const inputStyle = 'input mt-1 w-full text-base'
const selectStyle = 'select mt-1 w-full text-base'

export function GoalForm({ onSave, isSaving, error }) {
  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    onSave({ ...details, target_date: details.target_date || null })
  }

  return (
    <form className="card max-w-2xl bg-base-100" onSubmit={handleSubmit}>
      <div className="card-body gap-5">
        {error && <p className="alert alert-error" role="alert">{error.message}</p>}

        <label>
          Goal name
          <input className={inputStyle} name="name" maxLength="100" required />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            Target amount
            <input className={inputStyle} name="target_amount" type="number" min="0.01" max="9999999999.99" step="0.01" required />
          </label>
          <label>
            Target date (optional)
            <input className={inputStyle} name="target_date" type="date" />
          </label>
          <label>
            Amount to save each time
            <input className={inputStyle} name="saving_amount" type="number" min="0.01" max="9999999999.99" step="0.01" required />
          </label>
          <label>
            How often
            <select className={selectStyle} name="frequency">
              <option value="weekly">Every week</option>
              <option value="biweekly">Every 2 weeks</option>
              <option value="monthly">Every month</option>
            </select>
          </label>
          <label>
            Next saving date
            <input className={inputStyle} name="next_saving_date" type="date" defaultValue={getToday()} required />
          </label>
          <label>
            Priority
            <select className={selectStyle} name="priority" defaultValue="medium">
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </label>
        </div>

        <label>
          Color
          <input className="mt-1 block h-11 w-24 cursor-pointer" name="color" type="color" defaultValue="#2e7d32" />
        </label>

        <label>
          Notes (optional)
          <textarea className="textarea mt-1 w-full text-base" name="notes" rows="3" />
        </label>

        <div className="flex gap-3">
          <button className="btn btn-primary" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save goal'}
          </button>
          <Link className="btn" to="/">Cancel</Link>
        </div>
      </div>
    </form>
  )
}
