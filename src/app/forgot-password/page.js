"use client"

import { useState } from "react"
import Link from "next/link"

import BrandMark from "../../components/ui/BrandMark"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import { friendlyAuthError, isValidEmail } from "../../lib/authHelpers.mjs"
import { createClient } from "../../lib/supabase/client"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setSent(false)

    const trimmedEmail = email.trim()
    if (!isValidEmail(trimmedEmail)) {
      setError("Please enter a valid email address.")
      return
    }

    setSubmitting(true)
    try {
      const supabase = createClient()
      const redirectTo = `${window.location.origin}/reset-password`
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo,
      })

      if (resetError) {
        setError(friendlyAuthError(resetError, "en"))
        return
      }

      setSent(true)
    } catch (err) {
      setError(friendlyAuthError(err, "en"))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream/60 text-ink">
      <header className="border-b border-line bg-white">
        <div className="wrap flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
            <BrandMark />
            <span>Cortiq Forms</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink">
            Reset your password
          </h1>
          <p className="mt-1.5 text-sm text-mut">
            Enter your email address and we will send you a link to set a new password.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-xs font-bold uppercase tracking-wider text-muted"
              >
                Email
              </label>
              <Input
                id="forgot-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 min-h-11 rounded-xl text-sm"
                required
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
              >
                {error}
              </p>
            )}

            {sent && (
              <p
                role="status"
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-700"
              >
                Check your email for a password reset link.
              </p>
            )}

            <Button type="submit" disabled={submitting} className="min-h-11 w-full rounded-xl text-sm">
              {submitting ? "Sending…" : "Send reset link"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
