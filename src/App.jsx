import Header from './components/Header'
import KpiCard from './components/KpiCard'
import HealthBadge from './components/HealthBadge'
import PipelineFunnel from './components/PipelineFunnel'
import WeeklyTrendChart from './components/WeeklyTrendChart'
import ThisWeekPanel from './components/ThisWeekPanel'
import TrafficLight from './components/TrafficLight'
import {
  weeklyLeads,
  monthlyLeads,
  discoveryCalls,
  pipelineStages,
  thisWeek,
  showUpRateTarget,
} from './data/dummyData'
import { getHealthStatus, getOverallHealth } from './utils/health'

export default function App() {
  const leadsStatus = getHealthStatus(monthlyLeads.actual, monthlyLeads.target)
  const callsStatus = getHealthStatus(discoveryCalls.actual, discoveryCalls.target)

  const bookedCall = pipelineStages.find((s) => s.stage === 'Booked Call').count
  const showedUp = pipelineStages.find((s) => s.stage === 'Showed Up').count
  const showUpRate = showedUp / bookedCall
  const showUpStatus = getHealthStatus(showUpRate, showUpRateTarget)

  const overallStatus = getOverallHealth([leadsStatus, callsStatus, showUpStatus])

  const newLead = pipelineStages[0].count
  const enrolled = pipelineStages[pipelineStages.length - 1].count
  const conversionRate = Math.round((enrolled / newLead) * 100)

  return (
    <div className="min-h-screen bg-[#f9f9f7] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <Header />

        <section
          aria-label="Health indicator legend"
          className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-black/[0.06] bg-white px-5 py-3 shadow-sm"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Legend
          </span>
          <TrafficLight status={leadsStatus} label="Leads vs target" />
          <TrafficLight status={callsStatus} label="Calls booked vs target" />
          <TrafficLight status={showUpStatus} label="Show-up rate" />
        </section>

        <section className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Leads This Month"
            value={monthlyLeads.actual}
            sublabel={`Target: ${monthlyLeads.target}/month`}
            status={leadsStatus}
          />
          <KpiCard
            label="Discovery Calls Booked"
            value={discoveryCalls.actual}
            sublabel={`Target: ${discoveryCalls.target}/month`}
            status={callsStatus}
          />
          <KpiCard
            label="Lead → Enrolled Conversion"
            value={`${conversionRate}%`}
            sublabel="Across the full pipeline"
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
