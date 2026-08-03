import TrafficLight from './TrafficLight'

export default function KpiCard({ label, value, sublabel, status }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-ink-secondary">{label}</p>
        {status && <TrafficLight status={status} label="" />}
      </div>
      <p className="mt-3 text-3xl font-bold tabular-nums text-ink-primary sm:text-4xl">{value}</p>
      {sublabel && <p className="mt-1 text-sm text-ink-muted">{sublabel}</p>}
    </div>
  )
}
