// Dummy data for Peak Performance PT — Performance Dashboard.
// Replace this file with a real data source (API/CRM export) to make the
// dashboard live; every component reads only from the shapes exported here.
//
// The business itself (client) and the period-toggle labels (periodOptions)
// don't vary — only the underlying numbers do, which is why they're split
// out from `scenarios` below.

export const client = {
  businessName: 'Peak Performance PT',
  ownerName: 'Sarah Mitchell',
  location: 'Brisbane, QLD',
}

// Top-row KPI reporting periods available on the period toggle.
export const periodOptions = [
  { key: 'week', label: 'This Week' },
  { key: 'month', label: 'This Month' },
  { key: 'allTime', label: 'All Time' },
]

// Three full data presets Sarah's dashboard can be viewed with, selectable
// from the Sample Data page. Each contains the complete shape the dashboard
// needs: weeklyLeads, monthlyLeads, discoveryCalls, periodKpis,
// pipelineStages, thisWeek, and showUpRateTarget.
export const scenarios = {
  onTrack: {
    label: 'On Track',
    description: 'Strong lead flow, healthy pipeline, and calls booked close to target.',

    weeklyLeads: [
      { week: 'Wk 1', leads: 3 },
      { week: 'Wk 2', leads: 5 },
      { week: 'Wk 3', leads: 4 },
      { week: 'Wk 4', leads: 6 },
      { week: 'Wk 5', leads: 5 },
      { week: 'Wk 6', leads: 7 },
      { week: 'Wk 7', leads: 6 },
      { week: 'Wk 8', leads: 8 },
    ],

    monthlyLeads: { actual: 26, target: 20 },
    discoveryCalls: { actual: 8, target: 10 },

    periodKpis: {
      week: { unit: 'week', leads: { actual: 6, target: 5 }, calls: { actual: 3, target: 3 }, conversionRate: 15 },
      month: { unit: 'month', leads: { actual: 26, target: 20 }, calls: { actual: 8, target: 10 }, conversionRate: 11 },
      allTime: { unit: 'all-time', leads: { actual: 94, target: 80 }, calls: { actual: 31, target: 40 }, conversionRate: 13 },
    },

    pipelineStages: [
      { stage: 'New Lead', count: 45 },
      { stage: 'Contacted', count: 32 },
      { stage: 'Booked Call', count: 18 },
      { stage: 'Showed Up', count: 12 },
      { stage: 'Enrolled', count: 3 },
    ],

    thisWeek: { newLeads: 6, callsBooked: 3, upcomingCalls: 4, noShows: 1 },

    // Target show-up rate for booked discovery calls (Showed Up / Booked Call).
    showUpRateTarget: 0.8,
  },

  needsAttention: {
    label: 'Needs Attention',
    description: 'Leads and calls booked are both trailing target — flat growth, no clear momentum.',

    weeklyLeads: [
      { week: 'Wk 1', leads: 5 },
      { week: 'Wk 2', leads: 3 },
      { week: 'Wk 3', leads: 4 },
      { week: 'Wk 4', leads: 4 },
      { week: 'Wk 5', leads: 4 },
      { week: 'Wk 6', leads: 4 },
      { week: 'Wk 7', leads: 3 },
      { week: 'Wk 8', leads: 5 },
    ],

    monthlyLeads: { actual: 16, target: 20 },
    discoveryCalls: { actual: 7, target: 10 },

    periodKpis: {
      week: { unit: 'week', leads: { actual: 4, target: 5 }, calls: { actual: 3, target: 4 }, conversionRate: 9 },
      month: { unit: 'month', leads: { actual: 16, target: 20 }, calls: { actual: 7, target: 10 }, conversionRate: 8 },
      allTime: { unit: 'all-time', leads: { actual: 70, target: 80 }, calls: { actual: 28, target: 40 }, conversionRate: 9 },
    },

    pipelineStages: [
      { stage: 'New Lead', count: 38 },
      { stage: 'Contacted', count: 17 },
      { stage: 'Booked Call', count: 8 },
      { stage: 'Showed Up', count: 5 },
      { stage: 'Enrolled', count: 2 },
    ],

    thisWeek: { newLeads: 4, callsBooked: 3, upcomingCalls: 3, noShows: 1 },

    showUpRateTarget: 0.8,
  },

  atRisk: {
    label: 'At Risk',
    description: 'Leads well below target and a poor show-up rate — most indicators are red.',

    weeklyLeads: [
      { week: 'Wk 1', leads: 6 },
      { week: 'Wk 2', leads: 5 },
      { week: 'Wk 3', leads: 4 },
      { week: 'Wk 4', leads: 4 },
      { week: 'Wk 5', leads: 3 },
      { week: 'Wk 6', leads: 2 },
      { week: 'Wk 7', leads: 2 },
      { week: 'Wk 8', leads: 2 },
    ],

    monthlyLeads: { actual: 9, target: 20 },
    discoveryCalls: { actual: 3, target: 10 },

    periodKpis: {
      week: { unit: 'week', leads: { actual: 2, target: 5 }, calls: { actual: 1, target: 3 }, conversionRate: 5 },
      month: { unit: 'month', leads: { actual: 9, target: 20 }, calls: { actual: 3, target: 10 }, conversionRate: 7 },
      allTime: { unit: 'all-time', leads: { actual: 35, target: 80 }, calls: { actual: 12, target: 40 }, conversionRate: 6 },
    },

    pipelineStages: [
      { stage: 'New Lead', count: 25 },
      { stage: 'Contacted', count: 7 },
      { stage: 'Booked Call', count: 3 },
      { stage: 'Showed Up', count: 1 },
      { stage: 'Enrolled', count: 0 },
    ],

    thisWeek: { newLeads: 2, callsBooked: 1, upcomingCalls: 1, noShows: 2 },

    showUpRateTarget: 0.8,
  },
}

export const DEFAULT_SCENARIO = 'onTrack'
