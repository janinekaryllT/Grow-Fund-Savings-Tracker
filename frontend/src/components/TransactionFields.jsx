import { getToday } from '../utils/dates'

const inputStyle = 'input mt-1 w-full text-base'

export function TransactionFields({ categories, transaction }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label>
        Category
        <select className="select mt-1 w-full text-base" name="category" defaultValue={transaction?.category ?? ''} required>
          <option value="" disabled>Choose a category</option>
          {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <label>
        Amount
        <input className={inputStyle} name="amount" type="number" min="0.01" max="9999999999.99" step="0.01" defaultValue={transaction?.amount} required />
      </label>
      <label>
        Date
        <input className={inputStyle} name="date" type="date" defaultValue={transaction?.date ?? getToday()} required />
      </label>
      <label>
        Description (optional)
        <input className={inputStyle} name="description" maxLength="200" defaultValue={transaction?.description} />
      </label>
    </div>
  )
}
