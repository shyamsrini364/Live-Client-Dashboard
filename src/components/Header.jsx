import { client, periodOptions } from '../data/dummyData'
import PeriodToggle from './PeriodToggle'

export default function Header({ selectedPeriod, onPeriodChange }) {
  const now = new Date()
  const monthLabel = now.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' })
  const weekLabel = now.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })

  return (
    <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-ink-primary sm:text-3xl">
          {client.businessName} <span className="text-ink-muted font-normal">—</span> Performance Dashboard
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          {client.ownerName} &middot; {client.location}
        </p>
      </div>
      <div className="flex flex-col items-start gap-2 sm:items-end">
        <PeriodToggle options={periodOptions} selected={selectedPeriod} onChange={onPeriodChange} />
        <div className="text-sm text-ink-secondary sm:text-right">
          <p>Week of {weekLabel}</p>
          <p className="font-medium text-ink-primary">{monthLabel}</p>
        </div>
      </div>
    </header>
  )
}
