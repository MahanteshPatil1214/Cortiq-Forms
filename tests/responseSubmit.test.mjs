import test from "node:test"
import assert from "node:assert/strict"

import { responsePayload, submitReducer } from "../src/lib/responseSubmit.mjs"

test("response payload carries form_id and answers as JSON-compatible data", () => {
  const answers = { "q-1": "Yes", "q-2": ["A", "B"] }

  assert.deepEqual(responsePayload("form-1", answers), {
    form_id: "form-1",
    answers,
  })
})

test("a second start does not replace an in-flight submit", () => {
  const submitting = { status: "submitting", error: "" }

  assert.equal(submitReducer(submitting, { type: "start" }), submitting)
})

test("failure stores a message and retry restarts the submit", () => {
  const failed = submitReducer(
    { status: "submitting", error: "" },
    { type: "failure", message: "Network error" },
  )

  assert.deepEqual(failed, { status: "error", error: "Network error" })
  assert.deepEqual(submitReducer(failed, { type: "retry" }), {
    status: "submitting",
    error: "",
  })
})

test("success marks the response as done", () => {
  const done = submitReducer(
    { status: "submitting", error: "" },
    { type: "success" },
  )

  assert.deepEqual(done, { status: "done", error: "" })
})
