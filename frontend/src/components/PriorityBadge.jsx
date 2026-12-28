const priorities = {
  high: { label: 'High priority', style: 'badge-accent' },
  medium: { label: 'Medium priority', style: 'badge-secondary' },
  low: { label: 'Low priority', style: 'badge-outline' },
}

export function PriorityBadge({ priority }) {
  const { label, style } = priorities[priority]
  return <span className={`badge ${style}`}>{label}</span>
}
