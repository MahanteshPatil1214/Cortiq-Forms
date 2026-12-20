import test from "node:test"
import assert from "node:assert/strict"

import { buildCsv, csvFileName } from "../src/lib/csvExport.mjs"

const questions = [
  { id: "q1", text: "Your name", is_label: true },
  { id: "q2", text: "Pick, one" },
]

const submitted = {
  answers: { q1: "Ananya", q2: ["A", "B"] },
  created_at: "2026-12-19T10:00:00.000Z",
}

test("creates a header with Respondent, question text, and submitted at", () => {
  const csv = buildCsv(questions, [])

  assert.ok(csv.startsWith('\uFEFFRespondent,Your name,"Pick, one",Submitted at\r\n'))
})

test("uses Hindi Respondent header and fallback label when lang is hi", () => {
  const csv = buildCsv([{ id: "q1", text: "नाम" }], [{ answers: {}, created_at: submitted.created_at }], "hi")

  assert.ok(csv.startsWith("\uFEFFउत्तरदाता,नाम,Submitted at\r\nजवाब #1,"))
})

test("joins checkbox answers with a pipe separator", () => {
  const csv = buildCsv(questions, [submitted])

  assert.ok(csv.includes("Ananya,Ananya,A | B,"))
})

test("escapes commas quotes and line breaks", () => {
  const value = 'Sharma, Ananya "A"\nIndia'
  const csv = buildCsv(
    [{ id: "q1", text: "Name" }],
    [{ answers: { q1: value }, created_at: submitted.created_at }],
  )

  assert.ok(csv.includes('Response #1,"Sharma, Ananya ""A""\nIndia"'))
})

test("accepts questions stored as JSON text", () => {
  const csv = buildCsv(JSON.stringify(questions), [])

  assert.ok(csv.startsWith('\uFEFFRespondent,Your name,"Pick, one",Submitted at\r\n'))
})

test("builds a safe filename from title and date", () => {
  const name = csvFileName("हिंदी फ़ॉर्म / test", new Date("2026-12-19T00:00:00.000Z"))

  assert.equal(name, "हिंदी-फ़ॉर्म-test-2026-12-19.csv")
})
