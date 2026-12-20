"use client"

import Card from "../ui/Card"

function BarChart({ data }) {
  const max = Math.max(...data.map((item) => item.value), 1)

  return (
    <div className="flex h-52 items-end gap-2 sm:gap-3">
      {data.map((item) => (
        <div key={item.day} className="flex h-full flex-1 flex-col items-center gap-2">
          <span className="text-xs font-semibold text-mut">{item.value}</span>
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-lg transition-[height] duration-200 ease-out motion-reduce:transition-none"
              style={{ height: `${(item.value / max) * 100}%`, backgroundColor: item.color }}
            />
          </div>
          <span className="text-xs font-medium text-mut">{item.day}</span>
        </div>
      ))}
    </div>
  )
}

function DonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let start = 0
  const stops = data
    .map((item) => {
      const from = total > 0 ? (start / total) * 100 : 0
      start += item.value
      const to = total > 0 ? (start / total) * 100 : 0
      return `${item.color} ${from}% ${to}%`
    })
    .join(", ")

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div
        className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
        style={{ background: total > 0 ? `conic-gradient(${stops})` : "#F4F4F5" }}
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-surface">
          <div className="text-center">
            <p className="text-2xl font-bold text-ink">{total}</p>
            <p className="text-xs text-mut">percent</p>
          </div>
        </div>
      </div>
      <ul className="w-full space-y-2">
        {data.map((item) => (
          <li key={item.label} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-mut">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
            <span className="font-semibold text-ink">{item.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RatingBars({ data }) {
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-sm font-medium text-mut">{item.label}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-cream">
            <div
              className="h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none"
              style={{ width: `${item.value}%`, backgroundColor: item.color }}
            />
          </div>
          <span className="w-10 shrink-0 text-right text-sm font-semibold text-ink">{item.value}%</span>
        </div>
      ))}
    </div>
  )
}

export default function ResultsCharts({ week, sources, ratings }) {
  return (
    <>
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="w-full">
          <h2 className="font-display text-2xl text-ink">Responses this week</h2>
          <p className="mt-1 text-sm text-mut">Daily submissions</p>
          <div className="mt-5">
            <BarChart data={week} />
          </div>
        </Card>

        <Card className="w-full">
          <h2 className="font-display text-2xl text-ink">Where people found you</h2>
          <p className="mt-1 text-sm text-mut">Share channel breakdown</p>
          <div className="mt-5">
            <DonutChart data={sources} />
          </div>
        </Card>
      </section>

      <Card className="w-full">
        <h2 className="font-display text-2xl text-ink">Rating breakdown</h2>
        <p className="mt-1 text-sm text-mut">How respondents rated the experience</p>
        <div className="mt-5">
          <RatingBars data={ratings} />
        </div>
      </Card>
    </>
  )
}
