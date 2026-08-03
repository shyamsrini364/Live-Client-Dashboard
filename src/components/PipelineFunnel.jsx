import { useState } from 'react'

// Ordinal blue ramp, darkening as leads move toward the enrolled stage.
const STAGE_COLORS = ['#86b6ef', '#5598e7', '#2a78d6', '#1c5cab', '#104281']

export default function PipelineFunnel({ stages }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const max = stages[0].count
  const hasSelection = selectedIndex !== null

  const toggleStage = (i) => {
    setSelectedIndex((current) => (current === i ? null : i))
  }

  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-ink-primary">Pipeline Conversion</h2>
      <p className="mb-5 text-sm text-ink-muted">
        How leads move from first contact to enrolled client — click a stage for details
      </p>

      <div>
        {stages.map((s, i) => {
          const widthPct = Math.max((s.count / max) * 100, 4)
          const conversionToNext =
            i < stages.length - 1 ? Math.round((stages[i + 1].count / s.count) * 100) : null

          const isSelected = selectedIndex === i
          const isDimmed = hasSelection && !isSelected

          const dropOffCount = i > 0 ? stages[i - 1].count - s.count : null
          const dropOffPct = i > 0 ? Math.round((dropOffCount / stages[i - 1].count) * 100) : null

          return (
            <div key={s.stage}>
              <div
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => toggleStage(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleStage(i)
                  }
                }}
                className={`flex cursor-pointer items-center gap-3 rounded-lg p-1 -m-1 transition-opacity duration-200 hover:bg-black/[0.03] ${
                  isDimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div className="w-24 shrink-0 text-sm font-medium text-ink-secondary sm:w-28">
                  {s.stage}
                </div>
                <div className="h-8 flex-1 rounded-md bg-[#f0efec]">
                  <div
                    className={`h-full rounded-md transition-all duration-200 ${
                      isSelected ? 'ring-2 ring-offset-1 ring-accent-600' : ''
                    }`}
                    style={{ width: `${widthPct}%`, backgroundColor: STAGE_COLORS[i] }}
                  />
                </div>
                <div className="w-9 shrink-0 text-right text-sm font-semibold tabular-nums text-ink-primary">
                  {s.count}
                </div>
              </div>

              {isSelected && (
                <div className="ml-24 mt-1.5 mb-1 rounded-md border border-accent-100 bg-accent-50 px-3 py-1.5 text-xs font-medium text-accent-700 sm:ml-28">
                  {i === 0
                    ? `Entry point of the funnel — ${s.count} leads this period`
                    : `${dropOffCount} leads (${dropOffPct}%) dropped off before this stage`}
                </div>
              )}

              {conversionToNext !== null && (
                <div
                  className={`ml-24 flex items-center gap-1.5 py-1 pl-1 text-xs text-ink-muted transition-opacity duration-200 sm:ml-28 ${
                    isDimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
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
