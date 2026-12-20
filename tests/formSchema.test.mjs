import test from "node:test"
import assert from "node:assert/strict"

import { packFormData, splitFormData } from "../src/lib/formSchema.mjs"

test("packFormData omits meta item when form description is empty", () => {
  const questions = [{ id: "q1", type: "short", text: "Name" }]
  assert.deepEqual(packFormData(questions, "   "), questions)
})

test("packFormData and splitFormData round-trip form description and questions", () => {
  const questions = [{ id: "q1", type: "short", text: "Name" }]
  const packed = packFormData(questions, "Tell us about today's session.")
  const { formDescription, questions: unpacked } = splitFormData(packed)

  assert.equal(formDescription, "Tell us about today's session.")
  assert.deepEqual(unpacked, questions)
})

test("splitFormData handles JSON string without meta item", () => {
  const raw = JSON.stringify([{ id: "q1", type: "rating", text: "Rate us" }])
  const { formDescription, questions } = splitFormData(raw)

  assert.equal(formDescription, "")
  assert.equal(questions.length, 1)
  assert.equal(questions[0].id, "q1")
})
