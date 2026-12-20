import test from "node:test"
import assert from "node:assert/strict"

import { buildResults } from "../src/lib/resultsData.mjs"

const questionsWithLabel = [
  { id: "q1", type: "short", text: "Your name", is_label: true },
  { id: "q2", type: "rating", text: "Rating" },
]

const responses = [
  {
    id: "r2",
    created_at: "2026-12-15T09:48:00.000Z",
    source: "Direct link",
    duration_seconds: 124,
    answers: JSON.stringify({ q1: "   ", q2: 4 }),
  },
  {
    id: "r1",
    created_at: "2026-12-14T10:24:00.000Z",
    source: "WhatsApp",
    duration_seconds: 72,
    answers: { q1: "  Ananya Sharma  ", q2: 5 },
  },
]

test("uses is_label answer trimmed and truncated to 30 chars, and Response #N otherwise", () => {
  const result = buildResults(responses, questionsWithLabel)

  assert.equal(result.stats[0].value, "2")
  assert.equal(result.responses.length, 2)
  assert.equal(result.responses[0].name, "Response #2")
  assert.equal(result.responses[1].name, "Ananya Sharma")
})

test("truncates long is_label answers to 30 characters", () => {
  const longName = "A".repeat(45)
  const result = buildResults(
    [{ id: "r1", created_at: "2026-12-14T10:24:00.000Z", answers: { q1: longName } }],
    questionsWithLabel,
  )

  assert.equal(result.responses[0].name, "A".repeat(30))
})

test("uses Response #N in submission order (oldest = 1) for forms without is_label and supports Hindi", () => {
  const en = buildResults(responses, [{ id: "q1", type: "short", text: "Name" }], "en")
  assert.equal(en.responses[0].name, "Response #2")
  assert.equal(en.responses[1].name, "Response #1")

  const hi = buildResults(responses, [{ id: "q1", type: "short", text: "Name" }], "hi")
  assert.equal(hi.responses[0].name, "जवाब #2")
  assert.equal(hi.responses[1].name, "जवाब #1")
})

test("counts submissions by weekday", () => {
  const { week } = buildResults(responses)

  assert.equal(week[0].day, "Mon")
  assert.equal(week[0].value, 1)
  assert.equal(week[1].value, 1)
})

test("groups sources from response rows", () => {
  const { sources } = buildResults(responses)

  assert.equal(sources[0].label, "Direct link")
  assert.equal(sources[0].value, 50)
})

test("derives rating percentages from answers", () => {
  const { ratings } = buildResults(responses)

  assert.equal(ratings[0].value, 50)
  assert.equal(ratings[1].value, 50)
})

test("returns an empty dashboard when there are no responses", () => {
  const result = buildResults([])

  assert.equal(result.stats[0].value, "0")
  assert.equal(result.responses.length, 0)
  assert.equal(result.ratings.every((item) => item.value === 0), true)
})
