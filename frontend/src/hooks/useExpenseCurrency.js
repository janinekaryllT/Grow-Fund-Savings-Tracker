import { useBudgets } from './useBudgets'

export function useExpenseCurrency() {
  const { data: budgets = [] } = useBudgets()

  return (date) => budgets.find((budget) => budget.start_date <= date && budget.end_date >= date)?.currency
}
