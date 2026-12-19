import test from "node:test"
import assert from "node:assert/strict"

import { heroCopy, langForText, marqueeItems } from "../src/lib/landingCopy.mjs"

test("English hero copy keeps the emphasized word", () => {
  const copy = heroCopy("en")

  assert.equal(copy.lead, "Forms that feel like a ")
  assert.equal(copy.emphasis, "conversation.")
  assert.equal(copy.tail, "")
})

test("Hindi hero copy uses the Devanagari headline", () => {
  const copy = heroCopy("hi")

  assert.equal(copy.lead, "फ़ॉर्म जो ")
  assert.equal(copy.emphasis, "बातचीत जैसे लगें।")
})

test("script detection assigns language attributes", () => {
  assert.equal(langForText("What's your name?"), "en")
  assert.equal(langForText("आपका नाम क्या है?"), "hi")
  assert.equal(langForText("तुमचे नाव काय?"), "mr")
  assert.equal(langForText("உங்கள் பெயர் என்ன?"), "ta")
  assert.equal(langForText("আপনার নাম কি?"), "bn")
})

test("marquee includes Hindi Tamil and Bengali questions", () => {
  const items = marqueeItems()

  assert.ok(items.length >= 5)
  assert.ok(items.some((item) => /[\u0900-\u097F]/.test(item)))
  assert.ok(items.some((item) => /[\u0B80-\u0BFF]/.test(item)))
  assert.ok(items.some((item) => /[\u0980-\u09FF]/.test(item)))
  assert.ok(items.includes("तुमचे नाव काय?"))
})
