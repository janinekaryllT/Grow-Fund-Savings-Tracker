import { useAuth } from '../hooks/useAuth'
import { currencies } from '../utils/currencies'

export function CurrencyField({ currency, className }) {
  const { user } = useAuth()

  return (
    <label className={className}>
      Currency
      <select className="select mt-1 w-full text-base" name="currency" defaultValue={currency}>
        <option value="">My currency{user && ` (${user.currency})`}</option>
        {currencies.map(({ code, name }) => (
          <option key={code} value={code}>{name} ({code})</option>
        ))}
      </select>
    </label>
  )
}
