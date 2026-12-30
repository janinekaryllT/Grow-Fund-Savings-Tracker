import { useUpdateMe } from '../hooks/useUpdateMe'
import { currencies } from '../utils/currencies'

export function SettingsForm({ user }) {
  const updateMe = useUpdateMe()

  function handleSubmit(event) {
    event.preventDefault()
    updateMe.mutate(Object.fromEntries(new FormData(event.target)))
  }

  return (
    <form className="card max-w-2xl bg-base-100" onSubmit={handleSubmit}>
      <div className="card-body gap-5">
        {updateMe.error && <p className="alert alert-error" role="alert">{updateMe.error.message}</p>}
        <div>
          <p>Email</p>
          <p className="font-bold wrap-anywhere">{user.email}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            First name
            <input className="input mt-1 w-full text-base" name="first_name" autoComplete="given-name" maxLength="150" defaultValue={user.first_name} required />
          </label>
          <label>
            Last name
            <input className="input mt-1 w-full text-base" name="last_name" autoComplete="family-name" maxLength="150" defaultValue={user.last_name} required />
          </label>
        </div>
        <label>
          Currency
          <select className="select mt-1 w-full text-base" name="currency" defaultValue={user.currency} required>
            {currencies.map(({ code, name }) => (
              <option key={code} value={code}>{name} ({code})</option>
            ))}
          </select>
        </label>
        <p className="text-sm">Changing the currency only changes the symbol. Your amounts are not converted. Goals and budgets with their own currency keep it.</p>
        <button className="btn btn-primary self-start" disabled={updateMe.isPending}>
          {updateMe.isPending ? 'Saving...' : 'Save settings'}
        </button>
      </div>
    </form>
  )
}
