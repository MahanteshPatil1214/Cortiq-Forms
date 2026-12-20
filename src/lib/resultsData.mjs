const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const WEEK_COLORS = ["#1D4ED8", "#3B82F6", "#60A5FA", "#10B981", "#6366F1", "#0EA5E9", "#1D4ED8"]
const SOURCE_COLORS = ["#1D4ED8", "#10B981", "#6366F1", "#F59E0B", "#0EA5E9", "#64748B"]
const RATING_COLORS = ["#10B981", "#3B82F6", "#6366F1", "#F59E0B", "#EF4444"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export function parseQuestions(value) {
  if (!value) return []
  if (typeof value === "string") {
    try {
      value = JSON.parse(value)
    } catch {
      return []
    }
  }
  return Array.isArray(value) ? value : []
}

export function parseAnswers(value) {
  if (!value) return {}
  if (typeof value === "string") {
    try {
      value = JSON.parse(value)
    } catch {
      return {}
    }
  }
  return typeof value === "object" && !Array.isArray(value) ? value : {}
}

function isAnswered(value) {
  if (value === undefined || value === null || value === "") return false
  if (Array.isArray(value)) return value.length > 0
  return true
}

function durationOf(row, answers) {
  const raw = row.duration_seconds ?? row.time_seconds ?? answers.duration_seconds ?? answers.time_seconds
  const seconds = Number(raw)
  return Number.isFinite(seconds) && seconds > 0 ? seconds : null
}

function formatDuration(seconds) {
  if (seconds === null) return "—"
  const minutes = Math.floor(seconds / 60)
  const rest = Math.round(seconds % 60)
  return `${minutes}m ${String(rest).padStart(2, "0")}s`
}

function formatSubmitted(value) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"

  const time = `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`
  const today = new Date()
  const dayDiff = Math.floor(
    (Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) -
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())) /
      86400000,
  )

  if (dayDiff === 0) return `Today, ${time}`
  if (dayDiff === 1) return `Yesterday, ${time}`
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}, ${time}`
}

function weekdayIndex(value) {
  if (!value) return -1
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return -1
  return (date.getUTCDay() + 6) % 7
}

function sourceOf(row, answers) {
  const source = row.source || answers.source || answers.channel
  return typeof source === "string" && source.trim() ? source.trim() : "Direct link"
}

function isComplete(answers) {
  const values = Object.values(answers)
  return values.length > 0 && values.every(isAnswered)
}

export function resultsLabels(lang = "en") {
  if (lang === "hi") {
    return {
      respondent: "उत्तरदाता",
      response: "जवाब",
    }
  }
  return {
    respondent: "Respondent",
    response: "Response",
  }
}

export function findLabelQuestionId(questions) {
  const list = parseQuestions(questions)
  const found = list.find((question) => question?.is_label === true)
  return found?.id ?? null
}

export function submissionOrderMap(rows) {
  const list = Array.isArray(rows) ? rows : []
  const indexed = list.map((row, index) => {
    const rawDate = row?.created_at || row?.submitted_at
    const ms = rawDate ? new Date(rawDate).getTime() : Number.NaN
    return {
      row,
      index,
      time: Number.isFinite(ms) ? ms : null,
    }
  })

  indexed.sort((a, b) => {
    if (a.time !== null && b.time !== null && a.time !== b.time) {
      return a.time - b.time
    }
    if (a.time !== null && b.time === null) return -1
    if (a.time === null && b.time !== null) return 1
    return a.index - b.index
  })

  const map = new Map()
  indexed.forEach((item, orderIndex) => {
    map.set(item.row, orderIndex + 1)
  })
  return map
}

export function respondentLabel(row, questions, orderNumber, lang = "en") {
  const labelId = findLabelQuestionId(questions)
  if (labelId !== null) {
    const answers = parseAnswers(row?.answers)
    const raw = answers[labelId]
    if (raw !== undefined && raw !== null && !Array.isArray(raw)) {
      const trimmed = String(raw).trim()
      if (trimmed.length > 0) {
        return trimmed.slice(0, 30)
      }
    }
  }

  const { response } = resultsLabels(lang)
  return `${response} #${orderNumber}`
}

export function buildResults(rows, questions = [], lang = "en") {
  const safeRows = Array.isArray(rows) ? rows : []
  const parsedQuestions = parseQuestions(questions)
  const orderMap = submissionOrderMap(safeRows)

  const entries = safeRows.map((row) => {
    const safeRow = row || {}
    const answers = parseAnswers(safeRow.answers)
    return {
      row: safeRow,
      answers,
      source: sourceOf(safeRow, answers),
      duration: durationOf(safeRow, answers),
      orderNumber: orderMap.get(row) ?? 1,
    }
  })

  const total = entries.length
  const completed = entries.filter((entry) => isComplete(entry.answers)).length
  const completion = total ? Math.round((completed / total) * 100) : 0
  const durations = entries.map((entry) => entry.duration).filter((value) => value !== null)
  const average = durations.length
    ? Math.round(durations.reduce((sum, value) => sum + value, 0) / durations.length)
    : null
  const visitors = new Set(
    entries
      .map(({ row, answers }) => row.visitor_id || row.session_id || answers.visitor_id)
      .filter(Boolean),
  )

  const stats = [
    {
      label: "Total responses",
      value: String(total),
      note: total ? "From this form" : "Waiting for the first one",
    },
    { label: "Completion rate", value: `${completion}%`, note: "Answered questions" },
    { label: "Average time", value: formatDuration(average), note: "Per response" },
    {
      label: "Unique visitors",
      value: String(visitors.size || total),
      note: "Distinct respondents",
    },
  ]

  const counts = Array(7).fill(0)
  entries.forEach(({ row }) => {
    const index = weekdayIndex(row.created_at || row.submitted_at)
    if (index >= 0) counts[index] += 1
  })
  const week = DAYS.map((day, index) => ({
    day,
    value: counts[index],
    color: WEEK_COLORS[index],
  }))

  const sourceCounts = new Map()
  entries.forEach(({ source }) => sourceCounts.set(source, (sourceCounts.get(source) || 0) + 1))
  const sources = [...sourceCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, count], index) => ({
      label,
      value: total ? Math.round((count / total) * 100) : 0,
      color: SOURCE_COLORS[index % SOURCE_COLORS.length],
    }))

  const ratingCounts = Array(6).fill(0)
  entries.forEach(({ answers }) => {
    Object.values(answers).forEach((value) => {
      const rating = Number(value)
      if (Number.isInteger(rating) && rating >= 1 && rating <= 5) ratingCounts[rating] += 1
    })
  })
  const ratingTotal = ratingCounts.slice(1).reduce((sum, value) => sum + value, 0)
  const ratings = [5, 4, 3, 2, 1].map((stars, index) => ({
    label: `${stars} stars`,
    value: ratingTotal ? Math.round((ratingCounts[stars] / ratingTotal) * 100) : 0,
    color: RATING_COLORS[index],
  }))

  const responses = entries.map(({ row, answers, source, duration, orderNumber }, index) => ({
    id: row.id || `${row.created_at || index}-${index}`,
    name: respondentLabel(row, parsedQuestions, orderNumber, lang),
    answers,
    submitted: formatSubmitted(row.created_at || row.submitted_at),
    source,
    time: formatDuration(duration),
    status: isComplete(answers) ? "Complete" : "Partial",
  }))

  return { stats, week, sources, ratings, responses }
}
