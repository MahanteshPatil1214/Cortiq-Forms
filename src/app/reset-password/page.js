"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import BrandMark from "../../components/ui/BrandMark"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import { friendlyAuthError, isValidPassword } from "../../lib/authHelpers.mjs"
import { createClient } from "../../lib/supabase/client"

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")

    if (!isValidPassword(password)) {
      setError("Password must be at least 8 characters.")
      return
    }

    setSubmitting(true)
    try {
      const supabase = createClient()
      const { error: updateError } = await supabase.auth.updateUser({ password })

      if (updateError) {
        setError(friendlyAuthError(updateError, "en"))
        return
      }

      setDone(true)
      setTimeout(() => {
        router.push("/forms")
        router.refresh()
      }, 800)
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
            Choose a new password
          </h1>
          <p className="mt-1.5 text-sm text-mut">
            Enter a new password with at least 8 characters.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reset-password"
                className="block text-xs font-bold uppercase tracking-wider text-muted"
              >
                New password
              </label>
              <div className="relative mt-1.5">
                <Input
                  id="reset-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  className="min-h-11 rounded-xl pr-16 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-mut hover:bg-cream hover:text-ink"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
              >
                {error}
              </p>
            )}

            {done && (
              <p
                role="status"
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-700"
              >
                Password updated. Taking you to your forms…
              </p>
            )}

            <Button type="submit" disabled={submitting} className="min-h-11 w-full rounded-xl text-sm">
              {submitting ? "Saving…" : "Update password"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
