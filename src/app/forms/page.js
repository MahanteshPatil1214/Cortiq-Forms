"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import AppHeader from "../../components/ui/AppHeader"
import Card from "../../components/ui/Card"
import DeleteFormDialog from "../../components/ui/DeleteFormDialog"
import { buildCsv, csvFileName } from "../../lib/csvExport.mjs"
import { deleteFormCopy } from "../../lib/deleteFormCopy.mjs"
import { splitFormData } from "../../lib/formSchema.mjs"
import { supabase } from "../../lib/supabase"

function FormsWorkspace() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialLang = searchParams.get("lang") === "hi" ? "hi" : "en"

  const [lang, setLang] = useState(initialLang)
  const [status, setStatus] = useState("loading")
  const [forms, setForms] = useState([])
  const [counts, setCounts] = useState({})
  const [copiedId, setCopiedId] = useState(null)
  const [openMenuId, setOpenMenuId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deletedBanner, setDeletedBanner] = useState(searchParams.get("deleted") === "1")
  const [error, setError] = useState("")

  const dCopy = deleteFormCopy(lang)
  const textLang = lang === "hi" ? "hi" : undefined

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
          ; (responseRows || []).forEach((row) => {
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

  async function downloadFormCsv(form) {
    const { data: rows } = await supabase
      .from("responses")
      .select("*")
      .eq("form_id", form.id)
      .order("created_at", { ascending: false })

    const blob = new Blob([buildCsv(form.questions || [], rows || [], lang)], {
      type: "text/csv;charset=utf-8",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = csvFileName(form.title || "form")
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return false

    const { error: deleteError } = await supabase
      .from("forms")
      .delete()
      .eq("id", deleteTarget.id)

    if (deleteError) return false

    setForms((current) => current.filter((item) => item.id !== deleteTarget.id))
    setDeleteTarget(null)
    setDeletedBanner(true)
    return true
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <AppHeader
        active="forms"
        rightSlot={
          <div
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-line bg-cream p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Switch language"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`min-h-[34px] rounded-full px-2.5 transition-colors ${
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
              className={`min-h-[34px] rounded-full px-2.5 transition-colors ${
                lang === "hi" ? "bg-ink text-white" : "text-mut hover:text-ink"
              }`}
            >
              हि
            </button>
          </div>
        }
      />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-mut">Your workspace</p>
            <h1 className="mt-1 font-display text-4xl text-ink sm:text-5xl">My forms</h1>
          </div>
          <Link href="/create" className="btn w-full sm:w-auto">
            Create a form
          </Link>
        </div>

        {deletedBanner && (
          <div
            role="status"
            lang={textLang}
            className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-ink bg-white px-4 py-3 text-sm font-semibold text-ink"
          >
            <span>{dCopy.deletedNotice}</span>
            <button
              type="button"
              onClick={() => setDeletedBanner(false)}
              aria-label="Dismiss notice"
              className="min-h-[44px] min-w-[44px] rounded-lg text-sm hover:bg-cream"
            >
              ✕
            </button>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-ink"
          >
            {error}
          </p>
        )}

        {status === "loading" ? (
          <div className="mt-12 flex items-center justify-center gap-3 text-mut">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-ink" />
            <span className="text-sm font-semibold">Loading your forms…</span>
          </div>
        ) : forms.length === 0 ? (
          <Card className="mt-8 flex flex-col items-start justify-between gap-6 border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-2">
              <p className="text-sm font-medium text-mut">Ready in 60 seconds</p>
              <h2 className="font-display text-3xl text-ink">Create your first form</h2>
              <p className="max-w-md text-base text-mut">
                Ask one question at a time in English, Hindi, or any Indian language.
              </p>
            </div>

            <Link href="/create" className="btn w-full shrink-0 sm:w-auto">
              Create a form
            </Link>
          </Card>
        ) : (
          <div className="mt-6 space-y-4">
            {forms.map((form) => {
              const { formDescription, questions: realQuestions } = splitFormData(form.questions)
              const qCount = realQuestions.length
              const rCount = counts[form.id] || 0
              const shareText =
                typeof window !== "undefined"
                  ? `Please fill this form: ${window.location.origin}/f/${form.id}`
                  : `Please fill this form: /f/${form.id}`
              const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`
              const menuOpen = openMenuId === form.id

              return (
                <Card key={form.id} className="p-5">
                  <div className="space-y-4">
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-2xl text-ink">
                        {form.title || "Untitled form"}
                      </h2>
                      {formDescription && (
                        <p className="mt-1 line-clamp-1 text-sm text-mut">{formDescription}</p>
                      )}
                      <p className="mt-1 text-sm font-medium text-mut">
                        {qCount} {qCount === 1 ? "question" : "questions"} · {rCount}{" "}
                        {rCount === 1 ? "response" : "responses"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/f/${form.id}/results`}
                        className="btn min-h-[44px] flex-1 px-4 py-2 text-sm sm:flex-none"
                      >
                        View results
                      </Link>
                      <Link
                        href={`/f/${form.id}`}
                        className="btn-outline min-h-[44px] flex-1 px-4 py-2 text-sm sm:flex-none"
                      >
                        Open
                      </Link>

                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setOpenMenuId(menuOpen ? null : form.id)}
                          aria-haspopup="menu"
                          aria-expanded={menuOpen}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-ink"
                        >
                          More ⋯
                        </button>
                        {menuOpen && (
                          <div
                            role="menu"
                            className="absolute right-0 z-20 mt-1.5 w-48 rounded-2xl border border-line bg-white p-1.5 shadow-soft"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                copyLink(form.id)
                                setOpenMenuId(null)
                              }}
                              className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm font-medium text-ink hover:bg-cream"
                            >
                              {copiedId === form.id ? "Copied link" : "Copy link"}
                            </button>
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              role="menuitem"
                              onClick={() => setOpenMenuId(null)}
                              className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm font-medium text-ink hover:bg-cream"
                            >
                              Share on WhatsApp
                            </a>
                            <div className="my-1 border-t border-line" />
                            <button
                              type="button"
                              role="menuitem"
                              lang={textLang}
                              onClick={() => {
                                setOpenMenuId(null)
                                setDeleteTarget(form)
                              }}
                              className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm font-semibold text-ink hover:bg-cream"
                            >
                              {dCopy.deleteAction}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </main>

      <DeleteFormDialog
        open={Boolean(deleteTarget)}
        formTitle={deleteTarget?.title}
        responseCount={deleteTarget ? counts[deleteTarget.id] || 0 : 0}
        lang={lang}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        onDownloadCsv={deleteTarget ? () => downloadFormCsv(deleteTarget) : null}
      />
    </div>
  )
}

export default function FormsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <FormsWorkspace />
    </Suspense>
  )
}
