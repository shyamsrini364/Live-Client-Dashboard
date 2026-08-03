import { HEALTH_LABEL } from '../utils/health'

const STYLES = {
  green: {
    bg: 'bg-good/10',
    ring: 'ring-good/30',
    dot: 'bg-good',
    text: 'text-[#006300]',
  },
  amber: {
    bg: 'bg-warning/15',
    ring: 'ring-warning/40',
    dot: 'bg-warning',
    text: 'text-[#8a5a00]',
  },
  red: {
    bg: 'bg-critical/10',
    ring: 'ring-critical/30',
    dot: 'bg-critical',
    text: 'text-critical',
  },
}

export default function HealthBadge({ status }) {
  const s = STYLES[status]
  return (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl border border-black/[0.06] p-5 shadow-sm ring-1 ${s.bg} ${s.ring}`}
    >
      <p className="text-sm font-medium text-ink-secondary">Overall Health</p>
      <div className="mt-3 flex items-center gap-3">
        <span className={`h-4 w-4 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
        <p className={`text-2xl font-extrabold sm:text-3xl ${s.text}`}>{HEALTH_LABEL[status]}</p>
      </div>
      <p className="mt-1 text-sm text-ink-muted">Based on leads, calls booked &amp; show-up rate</p>
    </div>
  )
}
