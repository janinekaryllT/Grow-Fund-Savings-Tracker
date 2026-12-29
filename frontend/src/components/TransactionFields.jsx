import { getToday } from '../utils/dates'

const inputStyle = 'input mt-1 w-full text-base'

function CategoryOptions({ label, categories }) {
  if (categories.length === 0) return null

  return (
    <optgroup label={label}>
      {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
    </optgroup>
  )
}

export function TransactionFields({ categories, transaction }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label>
        Category
        <select className="select mt-1 w-full text-base" name="category" defaultValue={transaction?.category ?? ''} required>
          <option value="" disabled>Choose a category</option>
          <CategoryOptions label="Income" categories={categories.filter(({ kind }) => kind === 'income')} />
          <CategoryOptions label="Expenses" categories={categories.filter(({ kind }) => kind === 'expense')} />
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
