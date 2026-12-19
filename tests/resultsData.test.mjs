import test from "node:test"
import assert from "node:assert/strict"

import { buildResults } from "../src/lib/resultsData.mjs"

const responses = [
  {
    id: "r1",
    created_at: "2026-12-14T10:24:00.000Z",
    source: "WhatsApp",
    duration_seconds: 72,
    answers: { name: "Ananya", q1: "Yes", q2: 5 },
  },
  {
    id: "r2",
    created_at: "2026-12-15T09:48:00.000Z",
    source: "Direct link",
    duration_seconds: 124,
    answers: JSON.stringify({ name: "Rohan", q1: "No", q2: 4 }),
  },
]

test("builds total and table rows from real responses", () => {
  const result = buildResults(responses)

  assert.equal(result.stats[0].value, "2")
  assert.equal(result.responses.length, 2)
  assert.equal(result.responses[0].name, "Ananya")
})

test("counts submissions by weekday", () => {
  const { week } = buildResults(responses)

  assert.equal(week[0].day, "Mon")
  assert.equal(week[0].value, 1)
  assert.equal(week[1].value, 1)
})

test("groups sources from response rows", () => {
  const { sources } = buildResults(responses)

  assert.equal(sources[0].label, "WhatsApp")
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
