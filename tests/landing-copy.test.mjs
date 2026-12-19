import test from "node:test"
import assert from "node:assert/strict"

import { FORM_IDS, formFromParam, landingCopy } from "../src/lib/landing-copy.js"

test("English copy matches the approved demo", () => {
  const copy = landingCopy("en")

  assert.deepEqual(copy.heading, ["What do you", "want to ask?"])
  assert.equal(copy.sub, "Pick one, try the form on the right, then make it yours.")
  assert.deepEqual(copy.chips, ["Feedback", "RSVP", "Admission", "Survey"])
  assert.equal(copy.done, "Done. Just two questions.")
  assert.equal(copy.again, "Play again")
  assert.equal(copy.top, "Start a form")
})

test("Hindi copy switches the demo language", () => {
  const copy = landingCopy("hi")

  assert.deepEqual(copy.heading, ["आप क्या", "पूछना चाहते हैं?"])
  assert.equal(copy.sub, "एक चुनिए, दाईं ओर फ़ॉर्म आज़माइए, फिर अपना बनाइए।")
  assert.deepEqual(copy.chips, ["फ़ीडबैक", "न्योता", "प्रवेश", "सर्वे"])
  assert.equal(copy.done, "हो गया। बस दो सवाल थे।")
  assert.equal(copy.again, "फिर से")
  assert.equal(copy.top, "फ़ॉर्म बनाएँ")
})

test("every form type has a two question demo with three options", () => {
  for (const lang of ["en", "hi"]) {
    const copy = landingCopy(lang)

    assert.equal(copy.forms.length, FORM_IDS.length)

    for (const form of copy.forms) {
      assert.ok(FORM_IDS.includes(form.id))
      assert.equal(form.questions.length, 2)

      for (const question of form.questions) {
        assert.ok(question.prompt.length > 0)
        assert.equal(question.options.length, 3)
      }
    }
  }
})

test("form selection falls back safely for unknown URL values", () => {
  assert.equal(formFromParam("rsvp"), "rsvp")
  assert.equal(formFromParam("survey"), "survey")
  assert.equal(formFromParam("unknown"), "feedback")
  assert.equal(formFromParam(null), "feedback")
})

test("footer wordmark uses the full product name", () => {
  const copy = landingCopy("en")

  assert.equal(copy.footer.brand, "Cortiq Forms")
  assert.equal(copy.footer.mark, "Cortiq Forms")
  assert.equal(copy.footer.copyright, "© 2026 Cortiq. All rights reserved.")
})
