"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import BrandMark from "../../components/ui/BrandMark"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import {
  authCopy,
  friendlyAuthError,
  isValidEmail,
  isValidPassword,
  sanitizeNextPath,
} from "../../lib/authHelpers.mjs"
import { createClient } from "../../lib/supabase/client"

function EyeIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19" />
      <path d="m1 1 22 22" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialLang = searchParams.get("lang") === "hi" ? "hi" : "en"
  const nextPath = sanitizeNextPath(searchParams.get("next"), "/forms")

  const [lang, setLang] = useState(initialLang)
  const [mode, setMode] = useState("signin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  const copy = authCopy(lang)
  const textLang = lang === "hi" ? "hi" : undefined

  function switchMode(nextMode) {
    setMode(nextMode)
    setError("")
    setNotice("")
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setNotice("")

    const trimmedEmail = email.trim()
    if (!isValidEmail(trimmedEmail)) {
      setError(copy.invalidEmail)
      return
    }

    if (!isValidPassword(password)) {
      setError(copy.shortPassword)
      return
    }

    setSubmitting(true)
    try {
      const supabase = createClient()

      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        })

        if (signInError) {
          setError(friendlyAuthError(signInError, lang))
          return
        }

        router.push(nextPath)
        router.refresh()
        return
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
      })

      if (signUpError) {
        setError(friendlyAuthError(signUpError, lang))
        return
      }

      if (data?.session) {
        router.push(nextPath)
        router.refresh()
        return
      }

      setNotice(copy.confirmEmailNotice)
    } catch (err) {
      setError(friendlyAuthError(err, lang))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream/60 text-ink">
      <header className="border-b border-line bg-white">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
            <BrandMark />
            <span>{copy.brand}</span>
          </Link>

          <div
            className="inline-flex items-center rounded-full border border-line bg-cream p-0.5 text-xs font-semibold"
            role="group"
            aria-label={lang === "en" ? "Switch language" : "भाषा बदलें"}
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "en" ? "bg-white text-ink shadow-sm" : "text-mut hover:text-ink"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              lang="hi"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "hi" ? "bg-white text-ink shadow-sm" : "text-mut hover:text-ink"
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-cream p-1" role="tablist">
            {[
              { id: "signin", label: copy.signInTab },
              { id: "signup", label: copy.createTab },
            ].map((tab) => {
              const active = mode === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  lang={textLang}
                  onClick={() => switchMode(tab.id)}
                  className={`min-h-10 rounded-lg px-3 text-sm font-semibold transition-all ${
                    active ? "bg-white text-ink shadow-sm" : "text-mut hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            <h1 lang={textLang} className="font-display text-2xl font-extrabold tracking-tight text-ink">
              {mode === "signin" ? copy.signInHeading : copy.createHeading}
            </h1>
            <p lang={textLang} className="mt-1.5 text-sm text-mut">
              {copy.sub}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="auth-email"
                lang={textLang}
                className="block text-xs font-bold uppercase tracking-wider text-muted"
              >
                {copy.emailLabel}
              </label>
              <Input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={copy.emailPlaceholder}
                className="mt-1.5 min-h-11 rounded-xl text-sm"
                required
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                lang={textLang}
                className="block text-xs font-bold uppercase tracking-wider text-muted"
              >
                {copy.passwordLabel}
              </label>
              <div className="relative mt-1.5">
                <Input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={copy.passwordPlaceholder}
                  className="min-h-11 rounded-xl pr-11 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? copy.hidePassword : copy.showPassword}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-mut transition-colors hover:bg-cream hover:text-ink"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                lang={textLang}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
              >
                {error}
              </p>
            )}

            {notice && (
              <p
                role="status"
                lang={textLang}
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-700"
              >
                {notice}
              </p>
            )}

            <Button type="submit" disabled={submitting} className="min-h-11 w-full rounded-xl text-sm">
              {submitting
                ? mode === "signin"
                  ? copy.signingIn
                  : copy.creating
                : mode === "signin"
                  ? copy.signInButton
                  : copy.createButton}
            </Button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" lang={textLang} className="text-sm font-medium text-mut hover:text-ink">
            ← {copy.backHome}
          </Link>
        </div>
      </main>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream/60" />}>
      <LoginForm />
    </Suspense>
  )
}
