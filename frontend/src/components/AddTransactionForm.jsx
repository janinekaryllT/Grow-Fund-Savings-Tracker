import { Link } from 'react-router-dom'

import { useCategories } from '../hooks/useCategories'
import { useCreateTransaction } from '../hooks/useCreateTransaction'
import { useExpenseCurrency } from '../hooks/useExpenseCurrency'
import { useMoney } from '../hooks/useMoney'
import { useNotification } from '../hooks/useNotification'
import { TransactionFields } from './TransactionFields'

export function AddTransactionForm() {
  const { data: categories, error } = useCategories()
  const createTransaction = useCreateTransaction()
  const money = useMoney()
  const getCurrency = useExpenseCurrency()
  const notify = useNotification()

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.target
    const details = Object.fromEntries(new FormData(form))

    createTransaction.mutate(details, {
      onSuccess: (transaction) => {
        const amount = money(transaction.amount, getCurrency(transaction.date))
        notify(`${transaction.category_name} ${amount} was added.`)
        form.reset()
      },
    })
  }

  if (!categories && error) return <p className="alert alert-error" role="alert">{error.message}</p>
  if (!categories) return <p role="status">Loading your categories...</p>
  if (categories.length === 0) {
    return (
      <p className="card block bg-base-100 p-6">
        You need a category first. <Link className="link font-bold" to="/categories">Add a category</Link>
      </p>
    )
  }

  return (
    <form className="card bg-base-100" onSubmit={handleSubmit}>
      <div className="card-body gap-4">
        <h2 className="card-title">Add an expense</h2>
        {createTransaction.error && <p className="alert alert-error" role="alert">{createTransaction.error.message}</p>}
        <TransactionFields categories={categories} />
        <button className="btn btn-primary self-start" disabled={createTransaction.isPending}>Add</button>
      </div>
    </form>
  )
}
