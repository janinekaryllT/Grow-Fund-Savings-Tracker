import { useAuth } from './useAuth'

export function useMoney(defaultCurrency) {
  const { user } = useAuth()

  return (amount, ownCurrency = defaultCurrency) => {
    const currency = ownCurrency || user?.currency
    const isDifferent = user && currency !== user.currency
    const style = currency
      ? { style: 'currency', currency, currencyDisplay: 'narrowSymbol' }
      : { minimumFractionDigits: 2 }

    return new Intl.NumberFormat(undefined, style).format(amount) + (isDifferent ? `\u00a0${currency}` : '')
  }
}
