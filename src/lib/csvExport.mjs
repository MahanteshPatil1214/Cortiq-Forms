import {
  parseAnswers,
  parseQuestions,
  respondentLabel,
  resultsLabels,
  submissionOrderMap,
} from "./resultsData.mjs"

const BOM = "\uFEFF"
const LINE = "\r\n"

function cell(value) {
  if (value === undefined || value === null) return ""

  const text = Array.isArray(value) ? value.join(" | ") : String(value)
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`
  return text
}

export function buildCsv(questions, responses, lang = "en") {
  const list = parseQuestions(questions)
  const rows = Array.isArray(responses) ? responses : []
  const orderMap = submissionOrderMap(rows)
  const { respondent } = resultsLabels(lang)

  const lines = [
    [
      cell(respondent),
      ...list.map((question) => cell(question?.text || "Untitled question")),
      "Submitted at",
    ].join(","),
  ]

  rows.forEach((row) => {
    const answers = parseAnswers(row?.answers)
    const orderNumber = orderMap.get(row) ?? 1
    const label = respondentLabel(row, list, orderNumber, lang)
    const values = [
      cell(label),
      ...list.map((question) => cell(answers[question?.id])),
      cell(row?.created_at || row?.submitted_at || ""),
    ]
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
