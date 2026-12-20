"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"

import AppHeader from "../../../../components/ui/AppHeader"
import Button from "../../../../components/ui/Button"
import Card from "../../../../components/ui/Card"
import DeleteFormDialog from "../../../../components/ui/DeleteFormDialog"
import { buildCsv, csvFileName } from "../../../../lib/csvExport.mjs"
import { deleteFormCopy } from "../../../../lib/deleteFormCopy.mjs"
import { buildResults, parseQuestions, resultsLabels } from "../../../../lib/resultsData.mjs"
import { supabase } from "../../../../lib/supabase"

function StatCard({ label, value, note }) {
  return (
    <Card>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-mut">{label}</p>
      <p className="mt-3 font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">{value}</p>
      <p className="mt-2 text-sm font-medium text-accent-strong">{note}</p>
    </Card>
  )
}

function BarChart({ data }) {
  const max = Math.max(...data.map((item) => item.value), 1)

  return (
    <div className="flex h-52 items-end gap-2 sm:gap-3">
      {data.map((item) => (
        <div key={item.day} className="flex h-full flex-1 flex-col items-center gap-2">
          <span className="text-xs font-semibold text-muted">{item.value}</span>
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-xl transition-[height] duration-200 ease-out motion-reduce:transition-none"
              style={{ height: `${(item.value / max) * 100}%`, backgroundColor: item.color }}
            />
          </div>
          <span className="text-xs font-medium text-muted">{item.day}</span>
        </div>
      ))}
    </div>
  )
}

function DonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let start = 0
  const stops = data
    .map((item) => {
      const from = (start / total) * 100
      start += item.value
      const to = (start / total) * 100
      return `${item.color} ${from}% ${to}%`
    })
    .join(", ")

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div
        className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
        style={{ background: `conic-gradient(${stops})` }}
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-surface">
          <div className="text-center">
            <p className="text-2xl font-bold text-ink">{total}</p>
            <p className="text-xs text-muted">percent</p>
          </div>
        </div>
      </div>
      <ul className="w-full space-y-2">
        {data.map((item) => (
          <li key={item.label} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-muted">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
            <span className="font-semibold text-ink">{item.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RatingBars({ data }) {
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-sm font-medium text-muted">{item.label}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-cream">
            <div
              className="h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none"
              style={{ width: `${item.value}%`, backgroundColor: item.color }}
            />
          </div>
          <span className="w-10 shrink-0 text-right text-sm font-semibold text-ink">{item.value}%</span>
        </div>
      ))}
    </div>
  )
}

export default function ResultsPage() {
  const { id } = useParams()
  const router = useRouter()
  const [lang, setLang] = useState("en")
  const [selectedId, setSelectedId] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [access, setAccess] = useState("loading")
  const [source, setSource] = useState({ title: "", questions: [], rows: [] })

  useEffect(() => {
    let active = true

    async function loadResponses() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!active) return

      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(`/f/${id}/results`)}`)
        return
      }

      const { data: form, error: formError } = await supabase
        .from("forms")
        .select("title, questions, owner_id")
        .eq("id", id)
        .single()

      if (!active) return

      if (formError || !form || form.owner_id !== user.id) {
        setAccess("forbidden")
        return
      }

      const { data: rows, error: rowsError } = await supabase
        .from("responses")
        .select("*")
        .eq("form_id", id)
        .order("created_at", { ascending: false })

      if (!active) return
      const safeRows = rowsError ? [] : rows || []
      setSource({
        title: form.title || "form",
        questions: parseQuestions(form.questions),
        rows: safeRows,
      })
      setAccess("allowed")
    }

    loadResponses().catch(() => {
      if (active) setAccess("forbidden")
    })

    return () => {
      active = false
    }
  }, [id, router])

  const data = access === "allowed" ? buildResults(source.rows, source.questions, lang) : null

  function exportCsv() {
    const blob = new Blob([buildCsv(source.questions, source.rows, lang)], {
      type: "text/csv;charset=utf-8",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = csvFileName(source.title)
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function handleConfirmDelete() {
    const { error: deleteError } = await supabase
      .from("forms")
      .delete()
      .eq("id", id)

    if (deleteError) return false

    const params = new URLSearchParams({ deleted: "1" })
    if (lang === "hi") params.set("lang", "hi")
    router.push(`/forms?${params.toString()}`)
    router.refresh()
    return true
  }

  if (access === "forbidden") {
    return (
      <div className="min-h-screen bg-paper text-fg">
        <AppHeader />
        <main className="mx-auto flex min-h-[calc(100vh-4.25rem)] max-w-lg items-center justify-center px-4">
          <Card className="w-full p-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Private results</p>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-ink">
              This page is only for the form owner
            </h1>
            <p className="mt-2 text-sm text-mut">
              Sign in with the account that created this form to view its responses.
            </p>
            <Link href="/forms" className="btn mt-6 px-5 py-2.5 text-sm">
              Back to my forms
            </Link>
          </Card>
        </main>
      </div>
    )
  }

  if (access === "loading" || !data) {
    return (
      <div className="min-h-screen bg-paper text-fg">
        <AppHeader />
        <main className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center px-4">
          <div className="flex items-center gap-3 text-mut">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-accent" />
            <p className="text-base font-semibold">Loading responses…</p>
          </div>
        </main>
      </div>
    )
  }

  const {
    stats: STATS,
    week: WEEK,
    sources: SOURCES,
    ratings: RATINGS,
    responses: RESPONSES,
  } = data
  const labels = resultsLabels(lang)
  const dCopy = deleteFormCopy(lang)
  const selectedResponse = RESPONSES.find((item) => item.id === selectedId) || null

  return (
    <div className="min-h-screen bg-paper text-fg">
      <AppHeader />
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-strong">Results</p>
              <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
                {source.title && source.title !== "form" ? source.title : "Form responses"}
              </h1>
              <p className="mt-1 text-base text-mut">Form {id} · live results</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                className="inline-flex items-center self-start rounded-full border border-line bg-cream p-0.5 text-xs font-semibold sm:self-auto"
                role="group"
                aria-label="Results language"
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
              <Button variant="secondary" onClick={exportCsv} disabled={RESPONSES.length === 0}>
                Export CSV
              </Button>
              <Link
                href={`/f/${id}`}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-surface px-5 py-3 text-base font-semibold text-fg transition-all duration-200 hover:border-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none"
              >
                Open form
              </Link>
              {access === "allowed" && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((current) => !current)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    aria-label={dCopy.moreActions}
                    className="inline-flex min-h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface text-base font-bold text-fg transition-colors hover:border-slate-300 hover:bg-cream"
                  >
                    ⋯
                  </button>
                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 z-30 mt-2 w-48 rounded-xl border border-line bg-white p-1.5 shadow-soft"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        lang={lang === "hi" ? "hi" : undefined}
                        onClick={() => {
                          setMenuOpen(false)
                          setDeleteOpen(true)
                        }}
                        className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                      >
                        {dCopy.deleteForm}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </header>

          {RESPONSES.length === 0 ? (
            <Card className="py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v14H4z" />
                  <path d="M8 10h8M8 14h5" />
                </svg>
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-fg">No responses yet</h2>
              <p className="mx-auto mt-2 max-w-md text-base text-mut">
                Share your form and answers will show up here as soon as someone replies.
              </p>
            </Card>
          ) : (
            <>
              <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STATS.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </section>

              <section className="grid gap-6 lg:grid-cols-2">
                <Card>
                  <h2 className="font-display text-lg font-bold text-fg">Responses this week</h2>
                  <p className="mt-1 text-sm text-mut">Daily submissions</p>
                  <div className="mt-5">
                    <BarChart data={WEEK} />
                  </div>
                </Card>

                <Card>
                  <h2 className="font-display text-lg font-bold text-fg">Where people found you</h2>
                  <p className="mt-1 text-sm text-mut">Share channel breakdown</p>
                  <div className="mt-5">
                    <DonutChart data={SOURCES} />
                  </div>
                </Card>
              </section>

              <Card>
                <h2 className="font-display text-lg font-bold text-fg">Rating breakdown</h2>
                <p className="mt-1 text-sm text-mut">How respondents rated the experience</p>
                <div className="mt-5">
                  <RatingBars data={RATINGS} />
                </div>
              </Card>

              <Card>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-fg">Recent responses</h2>
                    <p className="mt-1 text-sm text-mut">Scroll sideways to see all columns</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">
                    {RESPONSES.length} shown
                  </span>
                </div>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-xs font-bold uppercase tracking-wide text-mut">
                        <th className="py-3 pr-6" lang={lang === "hi" ? "hi" : undefined}>
                          {labels.respondent}
                        </th>
                        <th className="py-3 pr-6">Submitted</th>
                        <th className="py-3 pr-6">Source</th>
                        <th className="py-3 pr-6">Time</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RESPONSES.map((response) => (
                        <tr
                          key={response.id}
                          onClick={() => setSelectedId(response.id)}
                          tabIndex={0}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault()
                              setSelectedId(response.id)
                            }
                          }}
                          className="cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-cream/60"
                        >
                          <td className="py-4 pr-6 font-semibold text-fg" lang={lang === "hi" ? "hi" : undefined}>
                            {response.name}
                          </td>
                          <td className="py-4 pr-6 text-mut">{response.submitted}</td>
                          <td className="py-4 pr-6 text-mut">{response.source}</td>
                          <td className="py-4 pr-6 text-mut">{response.time}</td>
                          <td className="py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                response.status === "Complete"
                                  ? "bg-accent-soft text-accent-strong"
                                  : "bg-paper text-mut"
                              }`}
                            >
                              {response.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}
        </div>
      </main>

      {selectedResponse && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-ink/30 backdrop-blur-[1px]"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="response-detail-title"
        >
          <div
            className="flex h-full w-full max-w-lg flex-col border-l border-line bg-white shadow-lift"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
              <div className="min-w-0">
                <p
                  className="text-xs font-bold uppercase tracking-wider text-muted"
                  lang={lang === "hi" ? "hi" : undefined}
                >
                  {labels.respondent}
                </p>
                <h2
                  id="response-detail-title"
                  lang={lang === "hi" ? "hi" : undefined}
                  className="mt-1 truncate font-display text-2xl font-extrabold text-ink"
                >
                  {selectedResponse.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-mut">
                  {selectedResponse.submitted} · {selectedResponse.source} · {selectedResponse.time}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close response details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-mut transition-colors hover:bg-cream hover:text-ink"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {source.questions.length === 0 ? (
                <p className="text-sm text-mut">No questions found for this form.</p>
              ) : (
                source.questions.map((question, index) => {
                  const raw = selectedResponse.answers?.[question.id]
                  const display = Array.isArray(raw)
                    ? raw.join(", ")
                    : raw !== undefined && raw !== null && String(raw).trim() !== ""
                      ? question.type === "rating"
                        ? `${raw} / 5`
                        : String(raw)
                      : "—"
                  return (
                    <div key={question.id || index} className="rounded-xl border border-line bg-cream/40 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted">
                        Question {index + 1}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-ink">
                        {question.text || "Untitled question"}
                      </p>
                      <p className="mt-2 break-words text-sm text-mut">{display}</p>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      )}
      <DeleteFormDialog
        open={deleteOpen}
        formTitle={source.title && source.title !== "form" ? source.title : "Untitled form"}
        responseCount={source.rows.length}
        lang={lang}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        onDownloadCsv={source.rows.length > 0 ? exportCsv : null}
      />
    </div>
  )
}
