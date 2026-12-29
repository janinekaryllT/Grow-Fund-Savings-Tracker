import { Link } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { currencies } from '../utils/currencies'
import { getToday } from '../utils/dates'

const inputStyle = 'input mt-1 w-full text-base'
const selectStyle = 'select mt-1 w-full text-base'

export function GoalForm({ goal, cancelTo = '/', onSave, isSaving, error }) {
  const { user } = useAuth()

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
          <input className={inputStyle} name="name" maxLength="100" defaultValue={goal?.name} required />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            Target amount
            <input className={inputStyle} name="target_amount" type="number" min="0.01" max="9999999999.99" step="0.01" defaultValue={goal?.target_amount} required />
          </label>
          <label>
            Target date (optional)
            <input className={inputStyle} name="target_date" type="date" defaultValue={goal?.target_date ?? ''} />
          </label>
          <label>
            Amount to save each time
            <input className={inputStyle} name="saving_amount" type="number" min="0.01" max="9999999999.99" step="0.01" defaultValue={goal?.saving_amount} required />
          </label>
          <label>
            How often
            <select className={selectStyle} name="frequency" defaultValue={goal?.frequency}>
              <option value="weekly">Every week</option>
              <option value="biweekly">Every 2 weeks</option>
              <option value="monthly">Every month</option>
            </select>
          </label>
          <label>
            Next saving date
            <input className={inputStyle} name="next_saving_date" type="date" defaultValue={goal?.next_saving_date ?? getToday()} required />
          </label>
          <label>
            Priority
            <select className={selectStyle} name="priority" defaultValue={goal?.priority ?? 'medium'}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </label>
          <label className="sm:col-span-2">
            Currency
            <select className={selectStyle} name="currency" defaultValue={goal?.currency}>
              <option value="">My currency{user && ` (${user.currency})`}</option>
              {currencies.map(({ code, name }) => (
                <option key={code} value={code}>{name} ({code})</option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Notes (optional)
          <textarea className="textarea mt-1 w-full text-base" name="notes" rows="3" defaultValue={goal?.notes} />
        </label>

        <div className="flex gap-3">
          <button className="btn btn-primary" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save goal'}
          </button>
          <Link className="btn" to={cancelTo}>Cancel</Link>
        </div>
      </div>
    </form>
  )
}
