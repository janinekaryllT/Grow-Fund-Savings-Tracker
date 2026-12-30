import { CurrencyField } from './CurrencyField'

const inputStyle = 'input mt-1 w-full text-base'

export function BudgetFields({ budget }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label>
        Budget amount
        <input className={inputStyle} name="amount" type="number" min="0.01" max="9999999999.99" step="0.01" defaultValue={budget.amount} required />
      </label>
      <CurrencyField currency={budget.currency} />
      <label>
        Start date
        <input className={inputStyle} name="start_date" type="date" defaultValue={budget.start_date} required />
      </label>
      <label>
        End date
        <input className={inputStyle} name="end_date" type="date" defaultValue={budget.end_date} required />
      </label>
    </div>
  )
}
