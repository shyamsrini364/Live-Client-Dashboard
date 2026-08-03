import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm shadow-md">
      <p className="font-medium text-ink-primary">{label}</p>
      <p className="text-ink-secondary">{payload[0].value} new leads</p>
    </div>
  )
}

function niceTicks(maxValue) {
  const step = Math.max(2, Math.ceil(maxValue / 4 / 2) * 2)
  const top = Math.ceil(maxValue / step) * step
  const ticks = []
  for (let t = 0; t <= top; t += step) ticks.push(t)
  return ticks
}

export default function WeeklyTrendChart({ data }) {
  const maxLeads = Math.max(...data.map((d) => d.leads))
  const ticks = niceTicks(maxLeads)
  const domainMax = ticks[ticks.length - 1]

  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-ink-primary">Weekly Leads Trend</h2>
      <p className="mb-4 text-sm text-ink-muted">New leads captured each week, last 8 weeks</p>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#e1e0d9" />
            <XAxis
              dataKey="week"
              tickLine={false}
              axisLine={{ stroke: '#c3c2b7' }}
              tick={{ fill: '#898781', fontSize: 12 }}
            />
            <YAxis
              domain={[0, domainMax]}
              ticks={ticks}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#898781', fontSize: 12 }}
              width={28}
            />
            <Tooltip cursor={{ fill: '#f0efec' }} content={<ChartTooltip />} />
            <Bar
              dataKey="leads"
              fill="#2a78d6"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
