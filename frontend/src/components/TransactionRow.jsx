import { useMoney } from '../hooks/useMoney'
import { formatDate } from '../utils/dates'

export function TransactionRow({ transaction }) {
  const money = useMoney()
  const isIncome = transaction.kind === 'income'

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="wrap-anywhere">
          <p className="font-bold">{transaction.category_name}</p>
          {transaction.description && <p>{transaction.description}</p>}
          <p className="text-sm">{formatDate(transaction.date)}</p>
        </div>
        <span className={`font-bold ${isIncome ? 'text-primary' : 'text-error'}`}>
          {isIncome ? '+' : '−'}{money(transaction.amount)}
        </span>
      </div>
    </li>
  )
}
