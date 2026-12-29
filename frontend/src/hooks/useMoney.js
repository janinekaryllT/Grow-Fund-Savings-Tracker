import { useAuth } from './useAuth'

export function useMoney(goalCurrency) {
  const { user } = useAuth()
  const currency = goalCurrency || user?.currency
  const isDifferent = user && currency !== user.currency
  const style = currency
    ? { style: 'currency', currency, currencyDisplay: 'narrowSymbol' }
    : { minimumFractionDigits: 2 }
  const formatter = new Intl.NumberFormat(undefined, style)

  return (amount) => formatter.format(amount) + (isDifferent ? `\u00a0${currency}` : '')
}
