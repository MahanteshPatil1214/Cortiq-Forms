import test from "node:test"
import assert from "node:assert/strict"

import { deleteFormCopy, isDeleteConfirmed } from "../src/lib/deleteFormCopy.mjs"

test("deleteFormCopy provides English and Hindi strings", () => {
  const en = deleteFormCopy("en")
  assert.equal(en.confirmWord, "DELETE")
  assert.equal(en.warning, "This cannot be undone. The share link will stop working.")
  assert.equal(en.deletedNotice, "Form deleted")

  const hi = deleteFormCopy("hi")
  assert.equal(hi.confirmWord, "हटाएँ")
  assert.equal(hi.deleteForm, "फ़ॉर्म हटाएँ")
})

test("isDeleteConfirmed requires exact confirmation word for active language", () => {
  assert.equal(isDeleteConfirmed("DELETE", "en"), true)
  assert.equal(isDeleteConfirmed("  DELETE ", "en"), true)
  assert.equal(isDeleteConfirmed("delete", "en"), false)
  assert.equal(isDeleteConfirmed("हटाएँ", "hi"), true)
  assert.equal(isDeleteConfirmed("DELETE", "hi"), false)
})
