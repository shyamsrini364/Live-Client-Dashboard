// Ordinal blue ramp, darkening as leads move toward the enrolled stage.
const STAGE_COLORS = ['#86b6ef', '#5598e7', '#2a78d6', '#1c5cab', '#104281']

export default function PipelineFunnel({ stages }) {
  const max = stages[0].count

  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-ink-primary">Pipeline Conversion</h2>
      <p className="mb-5 text-sm text-ink-muted">How leads move from first contact to enrolled client</p>

      <div>
        {stages.map((s, i) => {
          const widthPct = Math.max((s.count / max) * 100, 4)
          const conversionToNext =
            i < stages.length - 1 ? Math.round((stages[i + 1].count / s.count) * 100) : null

          return (
            <div key={s.stage}>
              <div className="flex items-center gap-3">
                <div className="w-24 shrink-0 text-sm font-medium text-ink-secondary sm:w-28">
                  {s.stage}
                </div>
                <div className="h-8 flex-1 rounded-md bg-[#f0efec]">
                  <div
                    className="h-full rounded-md transition-all"
                    style={{ width: `${widthPct}%`, backgroundColor: STAGE_COLORS[i] }}
                  />
                </div>
                <div className="w-9 shrink-0 text-right text-sm font-semibold tabular-nums text-ink-primary">
                  {s.count}
                </div>
              </div>

              {conversionToNext !== null && (
                <div className="ml-24 flex items-center gap-1.5 py-1 pl-1 text-xs text-ink-muted sm:ml-28">
                  <span aria-hidden="true">&darr;</span>
                  <span className="font-medium text-accent-600">{conversionToNext}% converted</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
