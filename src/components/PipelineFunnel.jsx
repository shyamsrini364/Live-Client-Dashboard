import { Fragment, useState } from 'react'

// Ordinal blue ramp, darkening as leads move toward the enrolled stage.
const STAGE_COLORS = ['#86b6ef', '#5598e7', '#2a78d6', '#1c5cab', '#104281']

const HEALTH_DOT_CLASS = { green: 'bg-good', amber: 'bg-warning', red: 'bg-critical' }

// Stage-to-stage conversion health: green >=50%, amber 30-49%, red <30%.
// (Distinct from the actual-vs-target thresholds in src/utils/health.js —
// this measures how well one stage holds onto the previous stage's volume.)
function conversionHealth(pct) {
  if (pct >= 50) return 'green'
  if (pct >= 30) return 'amber'
  return 'red'
}

const FUNNEL_HEIGHT = 112

export default function PipelineFunnel({ stages }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const hasSelection = selectedIndex !== null
  const maxCount = stages[0].count

  const toggleStage = (i) => {
    setSelectedIndex((current) => (current === i ? null : i))
  }

  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold text-ink-primary">Pipeline Conversion</h2>
      <p className="mb-5 text-sm text-ink-muted">
        How leads move from first contact to enrolled client — click a stage for details
      </p>

      <div className="-mx-1 overflow-x-auto px-1 pb-1">
        <div className="flex items-start">
          {stages.map((s, i) => {
            const prevStage = i > 0 ? stages[i - 1] : null
            const leftCount = prevStage ? prevStage.count : s.count
            const rightCount = s.count

            // Taper this segment's height from the previous stage's volume
            // down to this stage's own volume, so the funnel narrows
            // continuously across the full width rather than in steps.
            const topLeft = (1 - leftCount / maxCount) * 50
            const topRight = (1 - rightCount / maxCount) * 50

            const conversionPct = prevStage ? Math.round((s.count / prevStage.count) * 100) : null
            const dropCount = prevStage ? prevStage.count - s.count : null
            const dropPct = prevStage ? Math.round((dropCount / prevStage.count) * 100) : null
            const health = conversionPct !== null ? conversionHealth(conversionPct) : null

            const isSelected = selectedIndex === i
            const isDimmed = hasSelection && !isSelected

            const nextStage = i < stages.length - 1 ? stages[i + 1] : null
            const nextDropCount = nextStage ? s.count - nextStage.count : null
            const nextDropPct = nextStage ? Math.round((nextDropCount / s.count) * 100) : null

            return (
              <Fragment key={s.stage}>
                <div className="min-w-[50px] flex-1 sm:min-w-[68px]">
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
                    className={`cursor-pointer rounded-lg px-1 py-1 transition-opacity duration-200 hover:bg-black/[0.03] ${
                      isDimmed ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    <div className="relative" style={{ height: FUNNEL_HEIGHT }}>
                      <div
                        className={`absolute inset-0 transition-shadow duration-200 ${
                          isSelected ? 'ring-2 ring-offset-2 ring-accent-600' : ''
                        }`}
                        style={{
                          clipPath: `polygon(0% ${topLeft}%, 100% ${topRight}%, 100% ${
                            100 - topRight
                          }%, 0% ${100 - topLeft}%)`,
                          backgroundColor: STAGE_COLORS[i],
                        }}
                      />
                    </div>

                    <div className="mt-2 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {health && (
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${HEALTH_DOT_CLASS[health]}`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-xs font-medium leading-tight text-ink-secondary sm:text-sm">
                          {s.stage}
                        </span>
                      </div>
                      <p className="text-lg font-bold tabular-nums text-ink-primary sm:text-xl">
                        {s.count}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {prevStage ? `${conversionPct}% of ${prevStage.stage}` : 'Entry point'}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="mt-2 rounded-md border border-accent-100 bg-accent-50 px-2 py-1.5 text-center text-xs font-medium text-accent-700">
                      {prevStage
                        ? `${dropCount} leads (${dropPct}%) dropped off before this stage`
                        : `Entry point of the funnel — ${s.count} leads this period`}
                    </div>
                  )}
                </div>

                {nextStage && (
                  <div
                    aria-hidden="true"
                    className={`flex w-3 shrink-0 flex-col items-center justify-center gap-0.5 pt-1 text-center transition-opacity duration-200 sm:w-8 ${
                      hasSelection ? 'opacity-40' : 'opacity-100'
                    }`}
                    style={{ height: FUNNEL_HEIGHT }}
                  >
                    <span className="text-ink-muted">&rarr;</span>
                    <span className="hidden text-[11px] font-semibold leading-tight text-critical sm:block">
                      -{nextDropCount}
                    </span>
                    <span className="hidden text-[10px] leading-tight text-ink-muted sm:block">
                      {nextDropPct}% drop
                    </span>
                  </div>
                )}
              </Fragment>
            )
          })}
        </div>
      </div>
    </div>
  )
}
