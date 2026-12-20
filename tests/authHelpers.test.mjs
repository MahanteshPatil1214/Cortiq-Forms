import test from "node:test"
import assert from "node:assert/strict"

import {
  friendlyAuthError,
  isProtectedPath,
  isValidEmail,
  isValidPassword,
  sanitizeNextPath,
} from "../src/lib/authHelpers.mjs"

test("sanitizeNextPath allows only single-slash relative paths", () => {
  assert.equal(sanitizeNextPath("/forms"), "/forms")
  assert.equal(sanitizeNextPath("/create"), "/create")
  assert.equal(sanitizeNextPath("/f/abc/results?tab=1"), "/f/abc/results?tab=1")
  assert.equal(sanitizeNextPath("https://evil.com"), "/forms")
  assert.equal(sanitizeNextPath("//evil.com"), "/forms")
  assert.equal(sanitizeNextPath("/\\evil.com"), "/forms")
  assert.equal(sanitizeNextPath("forms"), "/forms")
  assert.equal(sanitizeNextPath(null), "/forms")
})

test("isValidEmail and isValidPassword validate client inputs", () => {
  assert.equal(isValidEmail("user@company.com"), true)
  assert.equal(isValidEmail("bad-email"), false)
  assert.equal(isValidPassword("12345678"), true)
  assert.equal(isValidPassword("short"), false)
})

test("isProtectedPath protects create, forms, and results but never public forms", () => {
  assert.equal(isProtectedPath("/create"), true)
  assert.equal(isProtectedPath("/forms"), true)
  assert.equal(isProtectedPath("/f/123/results"), true)
  assert.equal(isProtectedPath("/f/123"), false)
  assert.equal(isProtectedPath("/"), false)
  assert.equal(isProtectedPath("/login"), false)
})

test("friendlyAuthError returns plain-language English and Hindi messages", () => {
  assert.equal(
    friendlyAuthError({ code: "invalid_credentials", message: "Invalid login credentials" }, "en"),
    "Wrong email or password.",
  )
  assert.equal(
    friendlyAuthError({ code: "invalid_credentials", message: "Invalid login credentials" }, "hi"),
    "गलत ईमेल या पासवर्ड।",
  )
  assert.equal(
    friendlyAuthError({ code: "user_already_exists", message: "User already registered" }, "en"),
    "This email is already registered.",
  )
  assert.equal(
    friendlyAuthError({ message: "raw internal stack trace" }, "en"),
    "Something went wrong. Please try again.",
  )
})
