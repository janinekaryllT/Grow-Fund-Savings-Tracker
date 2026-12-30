function toDateText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function getToday() {
  return toDateText(new Date())
}

export function addDays(dateText, days) {
  const date = new Date(`${dateText}T00:00`)
  date.setDate(date.getDate() + days)
  return toDateText(date)
}

export function getDaysFromToday(days) {
  return addDays(getToday(), days)
}

export function getMonthStart(dateText) {
  return `${dateText.slice(0, 7)}-01`
}

export function getMonthEnd(dateText) {
  const [year, month] = dateText.split('-').map(Number)
  return toDateText(new Date(year, month, 0))
}

export function countDays(start, end) {
  const milliseconds = new Date(`${end}T00:00`) - new Date(`${start}T00:00`)
  return Math.round(milliseconds / 86400000) + 1
}

export function formatDate(date) {
  return new Date(`${date}T00:00`).toLocaleDateString(undefined, { dateStyle: 'medium' })
}
