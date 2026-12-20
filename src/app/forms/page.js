"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import AppHeader from "../../components/ui/AppHeader"
import Button from "../../components/ui/Button"
import Card from "../../components/ui/Card"
import { supabase } from "../../lib/supabase"

function questionCount(questions) {
  if (Array.isArray(questions)) return questions.length
  if (typeof questions === "string") {
    try {
      const parsed = JSON.parse(questions)
      return Array.isArray(parsed) ? parsed.length : 0
    } catch {
      return 0
    }
  }
  return 0
}

export default function FormsPage() {
  const router = useRouter()
  const [status, setStatus] = useState("loading")
  const [userId, setUserId] = useState(null)
  const [forms, setForms] = useState([])
  const [counts, setCounts] = useState({})
  const [copiedId, setCopiedId] = useState(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!active) return

      if (!user) {
        router.replace("/login?next=/forms")
        return
      }

      setUserId(user.id)

      const { data: rows, error: formsError } = await supabase
        .from("forms")
        .select("id, title, questions, created_at")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false })

      if (!active) return

      if (formsError) {
        setError("Could not load your forms right now. Please refresh and try again.")
        setStatus("ready")
        return
      }

      const list = rows || []
      setForms(list)

      if (list.length > 0) {
        const ids = list.map((item) => item.id)
        const { data: responseRows } = await supabase
          .from("responses")
          .select("form_id")
          .in("form_id", ids)

        if (!active) return

        const nextCounts = {}
        ;(responseRows || []).forEach((row) => {
          nextCounts[row.form_id] = (nextCounts[row.form_id] || 0) + 1
        })
        setCounts(nextCounts)
      }

      setStatus("ready")
    }

    load().catch(() => {
      if (active) {
        setError("Could not load your forms right now. Please refresh and try again.")
        setStatus("ready")
      }
    })

    return () => {
      active = false
    }
  }, [router])

  async function copyLink(formId) {
    try {
      const url = `${window.location.origin}/f/${formId}`
      await navigator.clipboard.writeText(url)
      setCopiedId(formId)
      setTimeout(() => {
        setCopiedId((current) => (current === formId ? null : current))
      }, 2000)
    } catch {
      setError("Could not copy the link. Please copy it from the form page.")
    }
  }

  async function deleteForm(formId) {
    if (!userId) return
    setDeletingId(formId)
    setError("")

    const { error: deleteError } = await supabase
      .from("forms")
      .delete()
      .eq("id", formId)
      .eq("owner_id", userId)

    setDeletingId(null)
    setConfirmDeleteId(null)

    if (deleteError) {
      setError("Could not delete this form. Please try again.")
      return
    }

    setForms((current) => current.filter((item) => item.id !== formId))
  }

  return (
    <div className="min-h-screen bg-cream/50 text-ink">
      <AppHeader active="forms" />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Your workspace</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              My forms
            </h1>
            <p className="mt-2 text-base text-mut">
              Manage your published forms, share links, and check responses.
            </p>
          </div>
          <Link href="/create" className="btn shrink-0 px-5 py-2.5 text-sm font-semibold">
            Create a form
          </Link>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
          >
            {error}
          </p>
        )}

        {status === "loading" ? (
          <div className="mt-12 flex items-center justify-center gap-3 text-mut">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-accent" />
            <span className="text-sm font-semibold">Loading your forms…</span>
          </div>
        ) : forms.length === 0 ? (
          <Card className="mt-8 flex flex-col items-start justify-between gap-6 border border-line bg-white p-8 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                Ready in 60 seconds
              </span>
              <h2 className="font-display text-2xl font-bold text-ink">Create your first form</h2>
              <p className="max-w-md text-base text-mut">
                Ask one question at a time in English, Hindi, or any Indian language — then share directly on WhatsApp.
              </p>
            </div>

            <Link href="/create" className="btn shrink-0 px-6 py-3 text-sm font-semibold">
              Create a form
            </Link>
          </Card>
        ) : (
          <div className="mt-8 space-y-4">
            {forms.map((form) => {
              const qCount = questionCount(form.questions)
              const rCount = counts[form.id] || 0
              const shareText =
                typeof window !== "undefined"
                  ? `Please fill this form: ${window.location.origin}/f/${form.id}`
                  : `Please fill this form: /f/${form.id}`
              const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`
              const isConfirming = confirmDeleteId === form.id
              const isDeleting = deletingId === form.id

              return (
                <Card key={form.id} className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-xl font-bold text-ink">
                        {form.title || "Untitled form"}
                      </h2>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs font-semibold text-mut">
                        <span>
                          {qCount} {qCount === 1 ? "question" : "questions"}
                        </span>
                        <span className="text-line">•</span>
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent">
                          {rCount} {rCount === 1 ? "response" : "responses"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/f/${form.id}`}
                        className="btn-outline min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold"
                      >
                        Open
                      </Link>
                      <Button
                        variant="secondary"
                        onClick={() => copyLink(form.id)}
                        className="min-h-10 rounded-lg px-3.5 py-2 text-xs"
                      >
                        {copiedId === form.id ? "Copied" : "Copy link"}
                      </Button>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
                      >
                        Share on WhatsApp
                      </a>
                      <Link
                        href={`/f/${form.id}/results`}
                        className="btn min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold"
                      >
                        View results
                      </Link>

                      {isConfirming ? (
                        <div className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 p-1">
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => deleteForm(form.id)}
                            className="rounded-md bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                          >
                            {isDeleting ? "Deleting…" : "Confirm delete"}
                          </button>
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-mut hover:bg-white hover:text-ink"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(form.id)}
                          className="inline-flex min-h-10 items-center justify-center rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
