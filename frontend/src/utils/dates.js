export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function formatDate(date) {
  return new Date(`${date}T00:00`).toLocaleDateString(undefined, { dateStyle: 'medium' })
}
