import { Link } from 'react-router-dom'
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
        <div className="flex items-center gap-2">
          <PeriodToggle options={periodOptions} selected={selectedPeriod} onChange={onPeriodChange} />
          <Link
            to="/sample-data"
            aria-label="Sample data settings"
            title="Sample data settings"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors duration-150 hover:bg-[#f0efec] hover:text-ink-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px]"
            >
              <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
          </Link>
        </div>
        <div className="text-sm text-ink-secondary sm:text-right">
          <p>Week of {weekLabel}</p>
          <p className="font-medium text-ink-primary">{monthLabel}</p>
        </div>
      </div>
    </header>
  )
}
