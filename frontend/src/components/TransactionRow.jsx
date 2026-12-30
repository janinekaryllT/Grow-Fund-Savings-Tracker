import { useState } from 'react'

import { useExpenseCurrency } from '../hooks/useExpenseCurrency'
import { useMoney } from '../hooks/useMoney'
import { formatDate } from '../utils/dates'
import { DeleteTransaction } from './DeleteTransaction'
import { EditTransactionForm } from './EditTransactionForm'

export function TransactionRow({ transaction }) {
  const [openPart, setOpenPart] = useState(null)
  const money = useMoney()
  const getCurrency = useExpenseCurrency()
  const close = () => setOpenPart(null)

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="wrap-anywhere">
          <p className="font-bold">{transaction.category_name}</p>
          {transaction.description && <p>{transaction.description}</p>}
          <p className="text-sm">{formatDate(transaction.date)}</p>
        </div>
        <span className="font-bold">{money(transaction.amount, getCurrency(transaction.date))}</span>
      </div>
      {!openPart && (
        <div className="mt-2 flex gap-3">
          <button className="btn btn-sm" type="button" onClick={() => setOpenPart('edit')}>Edit</button>
          <button className="btn btn-sm" type="button" onClick={() => setOpenPart('delete')}>Delete</button>
        </div>
      )}
      {openPart === 'edit' && <EditTransactionForm transaction={transaction} onClose={close} />}
      {openPart === 'delete' && <DeleteTransaction transaction={transaction} onClose={close} />}
    </li>
  )
}
