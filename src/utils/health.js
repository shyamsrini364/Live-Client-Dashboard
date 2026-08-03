/**
 * Traffic-light health status for a metric measured against its target.
 *
 * Rule: red if actual is below 70% of target, amber between 70-90%,
 * green above 90%. Used for the per-metric indicators and rolled up
 * into the overall dashboard health badge.
 *
 * @param {number} actual - the measured value
 * @param {number} target - the goal value
 * @returns {'green' | 'amber' | 'red'}
 */
export function getHealthStatus(actual, target) {
  if (!target || target <= 0) return 'red'
  const ratio = actual / target
  if (ratio >= 0.9) return 'green'
  if (ratio >= 0.7) return 'amber'
  return 'red'
}

// Worst-of rollup: overall health is only as good as the weakest metric.
const SEVERITY = { red: 0, amber: 1, green: 2 }

/**
 * Combine several per-metric statuses into one overall status by taking
 * the least healthy of the group.
 *
 * @param {Array<'green' | 'amber' | 'red'>} statuses
 * @returns {'green' | 'amber' | 'red'}
 */
export function getOverallHealth(statuses) {
  if (!statuses.length) return 'green'
  return statuses.reduce((worst, status) =>
    SEVERITY[status] < SEVERITY[worst] ? status : worst
  )
}

export const HEALTH_LABEL = {
  green: 'On Track',
  amber: 'Needs Attention',
  red: 'At Risk',
}
