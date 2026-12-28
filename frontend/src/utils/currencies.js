const names = new Intl.DisplayNames('en', { type: 'currency' })

export const currencies = Intl.supportedValuesOf('currency')
  .map((code) => ({ code, name: names.of(code) }))
  .sort((a, b) => a.name.localeCompare(b.name))
