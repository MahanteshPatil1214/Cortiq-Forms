"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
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

const ResultsCharts = dynamic(
  () => import("../../../../components/results/ResultsCharts"),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="h-[310px] rounded-2xl border border-line bg-white" />
          <div className="h-[310px] rounded-2xl border border-line bg-white" />
        </div>
        <div className="h-[260px] rounded-2xl border border-line bg-white" />
      </div>
    ),
  },
)

function StatCard({ label, value, note }) {
  return (
    <Card className="p-5">
      <p className="text-sm font-medium text-mut">{label}</p>
      <p className="mt-2 font-display text-4xl text-ink sm:text-5xl">{value}</p>
      <p className="mt-1.5 text-sm text-mut">{note}</p>
    </Card>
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
      <div className="min-h-screen bg-cream text-ink">
        <AppHeader />
        <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-lg items-center justify-center px-4">
          <Card className="w-full p-8 text-center">
            <p className="text-sm font-medium text-mut">Private results</p>
            <h1 className="mt-2 font-display text-3xl text-ink">
              This page is only for the form owner
            </h1>
            <p className="mt-2 text-base text-mut">
              Sign in with the account that created this form to view its responses.
            </p>
            <Link href="/forms" className="btn mt-6">
              Back to my forms
            </Link>
          </Card>
        </main>
      </div>
    )
  }

  if (access === "loading" || !data) {
    return (
      <div className="min-h-screen bg-cream text-ink">
        <AppHeader />
        <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
          <div className="flex items-center gap-3 text-mut">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-ink" />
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
    <div className="min-h-screen bg-cream text-ink">
      <AppHeader />
      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-mut">Results</p>
              <h1 className="mt-1 font-georgia text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {source.title && source.title !== "form" ? source.title : "Form responses"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-white p-1 text-xs font-semibold"
                role="group"
                aria-label="Results language"
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`min-h-[36px] rounded-full px-3 transition-colors ${
                    lang === "en" ? "bg-ink text-white" : "text-mut hover:text-ink"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  lang="hi"
                  onClick={() => setLang("hi")}
                  aria-pressed={lang === "hi"}
                  className={`min-h-[36px] rounded-full px-3 transition-colors ${
                    lang === "hi" ? "bg-ink text-white" : "text-mut hover:text-ink"
                  }`}
                >
                  हि
                </button>
              </div>

              <Button
                variant="secondary"
                onClick={exportCsv}
                disabled={RESPONSES.length === 0}
                className="min-h-[44px] px-4 py-2 text-sm"
              >
                Export CSV
              </Button>

              <Link
                href={`/f/${id}`}
                className="btn-outline min-h-[44px] px-4 py-2 text-sm"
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
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-white text-base font-bold text-ink hover:border-ink"
                  >
                    ⋯
                  </button>
                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 z-30 mt-2 w-48 rounded-2xl border border-line bg-white p-1.5 shadow-soft"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        lang={lang === "hi" ? "hi" : undefined}
                        onClick={() => {
                          setMenuOpen(false)
                          setDeleteOpen(true)
                        }}
                        className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm font-semibold text-ink hover:bg-cream"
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
              <h2 className="font-display text-3xl text-ink">No responses yet</h2>
              <p className="mx-auto mt-2 max-w-md text-base text-mut">
                Share your form and answers will show up here as soon as someone replies.
              </p>
            </Card>
          ) : (
            <>
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STATS.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </section>

              <ResultsCharts week={WEEK} sources={SOURCES} ratings={RATINGS} />

              <Card>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl text-ink">Recent responses</h2>
                    <p className="mt-1 text-sm text-mut">Tap a row to view all answers</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-ink">
                    {RESPONSES.length} shown
                  </span>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-sm font-semibold text-mut">
                        <th
                          className="sticky left-0 z-10 bg-white py-3 pr-4 shadow-[2px_0_6px_-2px_rgba(17,17,17,0.06)]"
                          lang={lang === "hi" ? "hi" : undefined}
                        >
                          {labels.respondent}
                        </th>
                        <th className="py-3 px-4">Submitted</th>
                        <th className="py-3 px-4">Source</th>
                        <th className="py-3 px-4">Time</th>
                        <th className="py-3 pl-4">Status</th>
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
                          className="cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-cream"
                        >
                          <td
                            className="sticky left-0 z-10 bg-white py-4 pr-4 font-semibold text-ink shadow-[2px_0_6px_-2px_rgba(17,17,17,0.06)]"
                            lang={lang === "hi" ? "hi" : undefined}
                          >
                            {response.name}
                          </td>
                          <td className="py-4 px-4 text-mut">{response.submitted}</td>
                          <td className="py-4 px-4 text-mut">{response.source}</td>
                          <td className="py-4 px-4 text-mut">{response.time}</td>
                          <td className="py-4 pl-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                response.status === "Complete"
                                  ? "bg-ink text-white"
                                  : "bg-cream text-mut"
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
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p
                  className="text-sm font-medium text-mut"
                  lang={lang === "hi" ? "hi" : undefined}
                >
                  {labels.respondent}
                </p>
                <h2
                  id="response-detail-title"
                  lang={lang === "hi" ? "hi" : undefined}
                  className="mt-1 truncate font-display text-2xl text-ink"
                >
                  {selectedResponse.name}
                </h2>
                <p className="mt-1 text-sm text-mut">
                  {selectedResponse.submitted} · {selectedResponse.source} · {selectedResponse.time}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close response details"
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink hover:bg-cream"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5 sm:px-6">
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
                    <div key={question.id || index} className="rounded-xl border border-line bg-cream p-4">
                      <p className="text-sm font-medium text-mut">Question {index + 1}</p>
                      <p className="mt-1 font-georgia text-base font-semibold text-ink">
                        {question.text || "Untitled question"}
                      </p>
                      <p className="mt-2 break-words text-base text-mut">{display}</p>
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
