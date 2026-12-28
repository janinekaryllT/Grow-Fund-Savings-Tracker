function toDateText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function getToday() {
  return toDateText(new Date())
}

export function getDaysFromToday(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toDateText(date)
}

export function formatDate(date) {
  return new Date(`${date}T00:00`).toLocaleDateString(undefined, { dateStyle: 'medium' })
}
