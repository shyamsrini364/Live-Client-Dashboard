import { Link } from 'react-router-dom'
import { client } from '../data/dummyData'
import { useScenario } from '../context/ScenarioContext'

const ACCENT_RING = {
  onTrack: 'ring-good/40 border-good/30 bg-good/5',
  needsAttention: 'ring-warning/40 border-warning/30 bg-warning/5',
  atRisk: 'ring-critical/40 border-critical/30 bg-critical/5',
}

const DOT_CLASS = {
  onTrack: 'bg-good',
  needsAttention: 'bg-warning',
  atRisk: 'bg-critical',
}

export default function SampleDataPage() {
  const { scenarioKey, setScenarioKey, scenarios } = useScenario()

  return (
    <div className="min-h-screen bg-[#f9f9f7] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-1">
          <Link
            to="/"
            className="mb-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent-600 transition-colors duration-150 hover:text-accent-700"
          >
            <span aria-hidden="true">&larr;</span> Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-ink-primary sm:text-3xl">Sample Data</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Choose a scenario to preview how {client.ownerName}'s dashboard looks under different
            business conditions. Your choice is saved and reflected immediately on the dashboard.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Object.entries(scenarios).map(([key, s]) => {
            const isActive = key === scenarioKey
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setScenarioKey(key)}
                className={`flex flex-col items-start rounded-2xl border p-5 text-left shadow-sm transition-all duration-150 ${
                  isActive
                    ? `${ACCENT_RING[key]} ring-2`
                    : 'border-black/[0.06] bg-white hover:border-black/[0.12]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT_CLASS[key]}`} aria-hidden="true" />
                    <span className="text-base font-semibold text-ink-primary">{s.label}</span>
                  </div>
                  {isActive && (
                    <span className="rounded-full bg-accent-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-ink-secondary">{s.description}</p>

                <dl className="mt-4 grid w-full grid-cols-2 gap-3 border-t border-black/[0.06] pt-4 text-xs">
                  <div>
                    <dt className="text-ink-muted">Leads this month</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-ink-primary">
                      {s.monthlyLeads.actual} / {s.monthlyLeads.target}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Calls booked</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-ink-primary">
                      {s.discoveryCalls.actual} / {s.discoveryCalls.target}
                    </dd>
                  </div>
                </dl>
              </button>
            )
          })}
        </section>

        <footer className="mt-8 text-center text-xs text-ink-muted">
          This is a static demo — the toggle simply swaps which local dummy data object is
          active. No data is sent anywhere.
        </footer>
      </div>
    </div>
  )
}
