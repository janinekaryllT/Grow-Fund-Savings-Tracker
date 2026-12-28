import { useAuth } from './useAuth'

export function useMoney() {
  const { user } = useAuth()
  const style = user
    ? { style: 'currency', currency: user.currency, currencyDisplay: 'narrowSymbol' }
    : { minimumFractionDigits: 2 }
  const formatter = new Intl.NumberFormat(undefined, style)

  return (amount) => formatter.format(amount)
}
