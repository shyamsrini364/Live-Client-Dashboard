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

// Pipeline stages shrink realistically at each step of the funnel.
export const pipelineStages = [
  { stage: 'New Lead', count: 45 },
  { stage: 'Contacted', count: 32 },
  { stage: 'Booked Call', count: 18 },
  { stage: 'Showed Up', count: 14 },
  { stage: 'Enrolled', count: 5 },
]

export const thisWeek = {
  newLeads: 6,
  callsBooked: 3,
  upcomingCalls: 4,
  noShows: 1,
}

// Target show-up rate for booked discovery calls (Showed Up / Booked Call).
export const showUpRateTarget = 0.8

