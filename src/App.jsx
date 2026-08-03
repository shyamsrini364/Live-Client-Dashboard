import { useState } from 'react'
import Header from './components/Header'
import KpiCard from './components/KpiCard'
import HealthBadge from './components/HealthBadge'
import PipelineFunnel from './components/PipelineFunnel'
import WeeklyTrendChart from './components/WeeklyTrendChart'
import ThisWeekPanel from './components/ThisWeekPanel'
import TrafficLight from './components/TrafficLight'
import { periodOptions } from './data/dummyData'
import { useScenario } from './context/ScenarioContext'
import { getHealthStatus, getOverallHealth } from './utils/health'

export default function App() {
  const { scenario } = useScenario()
  const { weeklyLeads, pipelineStages, thisWeek, showUpRateTarget, periodKpis } = scenario

  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const periodLabel = periodOptions.find((p) => p.key === selectedPeriod).label
  const current = periodKpis[selectedPeriod]

  const leadsStatus = getHealthStatus(current.leads.actual, current.leads.target)
  const callsStatus = getHealthStatus(current.calls.actual, current.calls.target)

  const bookedCall = pipelineStages.find((s) => s.stage === 'Booked Call').count
  const showedUp = pipelineStages.find((s) => s.stage === 'Showed Up').count
  const showUpRate = showedUp / bookedCall
  const showUpStatus = getHealthStatus(showUpRate, showUpRateTarget)

  const overallStatus = getOverallHealth([leadsStatus, callsStatus, showUpStatus])

  return (
    <div className="min-h-screen bg-[#f9f9f7] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <Header selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />

        <section
          aria-label="Health indicator legend"
          className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-black/[0.06] bg-white px-5 py-3 shadow-sm"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Health Indication
          </span>
          <TrafficLight status="green" label="On Track" />
          <TrafficLight status="amber" label="Needs Attention" />
          <TrafficLight status="red" label="At Risk" />
        </section>

        <section className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label={`Leads ${periodLabel}`}
            value={current.leads.actual}
            sublabel={`Target: ${current.leads.target}/${current.unit}`}
            status={leadsStatus}
          />
          <KpiCard
            label={`Discovery Calls Booked ${periodLabel}`}
            value={current.calls.actual}
            sublabel={`Target: ${current.calls.target}/${current.unit}`}
            status={callsStatus}
          />
          <KpiCard
            label="Lead → Enrolled Conversion"
            value={`${current.conversionRate}%`}
            sublabel={`Across the pipeline, ${periodLabel.toLowerCase()}`}
          />
          <HealthBadge status={overallStatus} />
        </section>

        <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <PipelineFunnel stages={pipelineStages} />
          <WeeklyTrendChart data={weeklyLeads} />
        </section>

        <section>
          <ThisWeekPanel data={thisWeek} />
        </section>

        <footer className="mt-8 text-center text-xs text-ink-muted">
          Data shown is illustrative sample data for demonstration purposes.
        </footer>
      </div>
    </div>
  )
}
