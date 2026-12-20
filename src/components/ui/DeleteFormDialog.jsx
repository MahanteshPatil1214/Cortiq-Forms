"use client"

import { useEffect, useRef, useState } from "react"

import Button from "./Button"
import Input from "./Input"
import { deleteFormCopy, isDeleteConfirmed } from "../../lib/deleteFormCopy.mjs"

function getFocusable(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
}

export default function DeleteFormDialog({
  open,
  formTitle,
  responseCount = 0,
  lang = "en",
  onClose,
  onConfirm,
  onDownloadCsv,
}) {
  const [typed, setTyped] = useState("")
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState("")
  const dialogRef = useRef(null)
  const inputRef = useRef(null)

  const copy = deleteFormCopy(lang)
  const textLang = lang === "hi" ? "hi" : undefined
  const confirmed = isDeleteConfirmed(typed, lang)

  useEffect(() => {
    if (!open) {
      setTyped("")
      setDeleting(false)
      setError("")
      return
    }

    const previousFocus = document.activeElement
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus()
    })

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (!deleting) {
          event.preventDefault()
          onClose()
        }
        return
      }

      if (event.key !== "Tab") return
      const focusables = getFocusable(dialogRef.current)
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey) {
        if (document.activeElement === first || !dialogRef.current?.contains(document.activeElement)) {
          event.preventDefault()
          last.focus()
        }
      } else if (document.activeElement === last || !dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("keydown", handleKeyDown)
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus()
      }
    }
  }, [open, deleting, onClose])

  if (!open) return null

  const responseLine =
    responseCount === 0
      ? copy.responsesZero
      : responseCount === 1
        ? copy.responsesSingular
        : copy.responsesPlural(responseCount)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!confirmed || deleting) return

    setDeleting(true)
    setError("")

    try {
      const ok = await onConfirm()
      if (!ok) {
        setError(copy.deleteError)
        setDeleting(false)
      }
    } catch {
      setError(copy.deleteError)
      setDeleting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-[1px]"
      onClick={() => {
        if (!deleting) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-lift sm:p-7"
      >
        <p lang={textLang} className="text-xs font-bold uppercase tracking-[0.14em] text-rose-600">
          {copy.dialogTitle}
        </p>
        <h2
          id="delete-dialog-title"
          className="mt-2 truncate font-display text-2xl font-extrabold text-ink"
        >
          {formTitle || "Untitled form"}
        </h2>

        <p lang={textLang} className="mt-3 text-sm font-semibold text-ink">
          {responseLine}
        </p>
        <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
          {copy.warning}
        </p>

        {responseCount > 0 && onDownloadCsv && (
          <div className="mt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={onDownloadCsv}
              disabled={deleting}
              lang={textLang}
              className="min-h-10 w-full rounded-xl px-4 py-2 text-xs font-semibold"
            >
              {copy.downloadCsvFirst}
            </Button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="delete-confirm-input"
              lang={textLang}
              className="block text-xs font-bold uppercase tracking-wider text-muted"
            >
              {copy.typePrompt}
            </label>
            <Input
              ref={inputRef}
              id="delete-confirm-input"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder={copy.confirmWord}
              autoComplete="off"
              disabled={deleting}
              className="mt-1.5 min-h-11 rounded-xl text-sm"
            />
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

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={deleting}
              lang={textLang}
              className="min-h-11 rounded-xl px-4 py-2 text-sm"
            >
              {copy.cancel}
            </Button>
            <button
              type="submit"
              disabled={!confirmed || deleting}
              lang={textLang}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {deleting && (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                />
              )}
              {deleting ? copy.deleting : copy.confirmDelete}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
