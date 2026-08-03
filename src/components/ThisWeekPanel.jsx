const TILES = (data) => [
  { label: 'New Leads', value: data.newLeads },
  { label: 'Calls Booked', value: data.callsBooked },
  { label: 'Upcoming Discovery Calls', value: data.upcomingCalls },
  {
    label: 'No-Shows',
    value: data.noShows,
    flagged: data.noShows > 0,
  },
]

export default function ThisWeekPanel({ data }) {
  const tiles = TILES(data)
  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-ink-primary">This Week at a Glance</h2>
      <p className="mb-4 text-sm text-ink-muted">Snapshot of activity so far this week</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {tiles.map((t) => (
          <div
            key={t.label}
            className={`rounded-xl p-4 ${t.flagged ? 'bg-critical/10' : 'bg-[#f9f9f7]'}`}
          >
            <p className={`text-2xl font-bold tabular-nums ${t.flagged ? 'text-critical' : 'text-ink-primary'}`}>
              {t.value}
            </p>
            <p className="mt-1 text-xs font-medium text-ink-secondary">{t.label}</p>
            {t.flagged && <p className="mt-1 text-xs font-medium text-critical">Follow up needed</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
