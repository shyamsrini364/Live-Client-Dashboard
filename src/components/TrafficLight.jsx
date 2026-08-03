const DOT_CLASS = {
  green: 'bg-good',
  amber: 'bg-warning',
  red: 'bg-critical',
}

export default function TrafficLight({ status, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`h-2.5 w-2.5 rounded-full ${DOT_CLASS[status]}`}
        aria-hidden="true"
      />
      <span className="text-xs text-ink-secondary">{label}</span>
    </div>
  )
}
