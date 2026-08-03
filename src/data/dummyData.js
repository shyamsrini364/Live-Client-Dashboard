// Dummy data for Peak Performance PT — Performance Dashboard.
// Replace this file with a real data source (API/CRM export) to make the
// dashboard live; every component reads only from the shapes exported here.

export const client = {
  businessName: 'Peak Performance PT',
  ownerName: 'Sarah Mitchell',
  location: 'Brisbane, QLD',
}

// Last 8 weeks of new leads, trending gently up with realistic week-to-week noise.
export const weeklyLeads = [
  { week: 'Wk 1', leads: 3 },
  { week: 'Wk 2', leads: 5 },
  { week: 'Wk 3', leads: 4 },
  { week: 'Wk 4', leads: 6 },
  { week: 'Wk 5', leads: 5 },
  { week: 'Wk 6', leads: 7 },
  { week: 'Wk 7', leads: 6 },
  { week: 'Wk 8', leads: 8 },
]

export const monthlyLeads = {
  actual: 26,
  target: 20,
}

export const discoveryCalls = {
  actual: 8,
  target: 10,
}

// Top-row KPI numbers for each selectable reporting period. Targets are
// illustrative (weekly/all-time targets pro-rated from the monthly target).
export const periodOptions = [
  { key: 'week', label: 'This Week' },
  { key: 'month', label: 'This Month' },
  { key: 'allTime', label: 'All Time' },
]

export const periodKpis = {
  week: {
    unit: 'week',
    leads: { actual: 6, target: 5 },
    calls: { actual: 3, target: 3 },
    conversionRate: 15,
  },
  month: {
    unit: 'month',
    leads: { actual: 26, target: 20 },
    calls: { actual: 8, target: 10 },
    conversionRate: 11,
  },
  allTime: {
    unit: 'all-time',
    leads: { actual: 94, target: 80 },
    calls: { actual: 31, target: 40 },
    conversionRate: 13,
  },
}

// Pipeline stages shrink realistically at each step of the funnel.
export const pipelineStages = [
  { stage: 'New Lead', count: 45 },
  { stage: 'Contacted', count: 32 },
  { stage: 'Booked Call', count: 18 },
  { stage: 'Showed Up', count: 12 },
  { stage: 'Enrolled', count: 3 },
]

export const thisWeek = {
  newLeads: 6,
  callsBooked: 3,
  upcomingCalls: 4,
  noShows: 1,
}

// Target show-up rate for booked discovery calls (Showed Up / Booked Call).
export const showUpRateTarget = 0.8

