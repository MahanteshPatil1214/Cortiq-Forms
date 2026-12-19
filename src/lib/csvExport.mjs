const BOM = "\uFEFF"
const LINE = "\r\n"

function parseQuestions(value) {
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

function parseAnswers(value) {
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

function cell(value) {
  if (value === undefined || value === null) return ""

  const text = Array.isArray(value) ? value.join(" | ") : String(value)
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`
  return text
}

export function buildCsv(questions, responses) {
  const list = parseQuestions(questions)
  const rows = Array.isArray(responses) ? responses : []

  const lines = [
    [...list.map((question) => cell(question?.text || "Untitled question")), "Submitted at"].join(","),
  ]

  rows.forEach((row) => {
    const answers = parseAnswers(row?.answers)
    const values = list.map((question) => cell(answers[question?.id]))
    values.push(cell(row?.created_at || row?.submitted_at || ""))
    lines.push(values.join(","))
  })

  return BOM + lines.join(LINE) + LINE
}

export function csvFileName(title, date = new Date()) {
  const base =
    String(title || "form")
      .replace(/[\\/:*?"<>|]/g, " ")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 60) || "form"
  const stamp = new Date(date).toISOString().slice(0, 10)
  return `${base}-${stamp}.csv`
}
