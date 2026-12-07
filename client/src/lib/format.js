export function bookingDate(today, inDays) {
  const d = new Date(today)
  d.setDate(d.getDate() + inDays)
  return d
}

export function formatDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
}

export function money(cents) {
  return `$${(cents / 100).toFixed(2)}`
}
