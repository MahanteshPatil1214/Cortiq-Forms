"use client"

import { useState } from "react"

import { supabase } from "../../lib/supabase"

const QUESTION_TYPES = [
  { value: "short", label: "Short text" },
  { value: "paragraph", label: "Paragraph" },
  { value: "multiple", label: "Multiple choice" },
  { value: "checkboxes", label: "Checkboxes" },
  { value: "dropdown", label: "Dropdown" },
  { value: "rating", label: "Rating (1-5)" },
]

const CHOICE_TYPES = new Set(["multiple", "checkboxes", "dropdown"])

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"

const smallButtonClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-40"

function ArrowIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={`h-4 w-4 ${className}`} aria-hidden="true">
      <path d="M10 4.5 4.5 10h3.5v6h4v-6h3.5L10 4.5Z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path fillRule="evenodd" d="M8.75 1.75a1 1 0 0 0-.98.8l-.2 1H4.5a1 1 0 1 0 0 2h11a1 1 0 1 0 0-2h-3.07l-.2-1a1 1 0 0 0-.98-.8h-2.5ZM6 7h8l-.7 10.2a1 1 0 0 1-1 .8H7.7a1 1 0 0 1-1-.8L6 7Z" clipRule="evenodd" />
    </svg>
  )
}

function newId() {
  return `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function makeQuestion(type = "short", id = newId()) {
  return {
    id,
    type,
    text: "",
    required: false,
    options: CHOICE_TYPES.has(type) ? ["", ""] : [],
  }
}

export default function CreatePage() {
  const [title, setTitle] = useState("Untitled form")
  const [questions, setQuestions] = useState(() => [makeQuestion("short", "q-1")])
  const [publishing, setPublishing] = useState(false)
  const [publishError, setPublishError] = useState("")
  const [shareUrl, setShareUrl] = useState("")
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState("")

  function patchQuestion(id, patch) {
    setQuestions((current) =>
      current.map((question) =>
        question.id === id ? { ...question, ...patch } : question
      )
    )
  }

  function changeType(id, type) {
    setQuestions((current) =>
      current.map((question) => {
        if (question.id !== id) return question
        const options = CHOICE_TYPES.has(type)
          ? question.options.length > 0 ? question.options : ["", ""]
          : []
        return { ...question, type, options }
      })
    )
  }

  function removeQuestion(id) {
    setQuestions((current) => current.filter((question) => question.id !== id))
  }

  function moveQuestion(index, direction) {
    setQuestions((current) => {
      const target = index + direction
      if (target < 0 || target >= current.length) return current
      const reordered = [...current]
      const moved = reordered[index]
      reordered[index] = reordered[target]
      reordered[target] = moved
      return reordered
    })
  }

  function patchOption(id, index, value) {
    setQuestions((current) =>
      current.map((question) =>
        question.id === id
          ? {
              ...question,
              options: question.options.map((option, optionIndex) =>
                optionIndex === index ? value : option
              ),
            }
          : question
      )
    )
  }

  function addOption(id) {
    setQuestions((current) =>
      current.map((question) =>
        question.id === id
          ? { ...question, options: [...question.options, ""] }
          : question
      )
    )
  }

  function removeOption(id, index) {
    setQuestions((current) =>
      current.map((question) =>
        question.id === id && question.options.length > 1
          ? { ...question, options: question.options.filter((_, optionIndex) => optionIndex !== index) }
          : question
      )
    )
  }

  async function publishForm() {
    setPublishing(true)
    setPublishError("")
    setShareUrl("")
    setCopied(false)
    setCopyError("")

    try {
      const { data, error } = await supabase
        .from("forms")
        .insert({ title, questions })
        .select("id")
        .single()

      if (error) {
        setPublishError(error.message)
        return
      }

      setShareUrl(`${window.location.origin}/f/${data.id}`)
    } catch (error) {
      setPublishError(error.message || "Could not publish the form.")
    } finally {
      setPublishing(false)
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setCopyError("")
    } catch {
      setCopyError("Could not copy the link. Please copy it manually.")
    }
  }

  const whatsappUrl = shareUrl
    ? `https://wa.me/?text=${encodeURIComponent(`Please fill this form: ${shareUrl}`)}`
    : ""

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <label htmlFor="form-title" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Form title
          </label>
          <input
            id="form-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Untitled form"
            className="mt-2 w-full rounded-lg border-0 border-b-2 border-slate-200 bg-white px-1 py-2 text-2xl font-semibold text-slate-900 placeholder:text-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-0"
          />
        </section>

        {questions.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No questions yet. Add one to get started.
          </p>
        ) : (
          <ol className="space-y-4">
            {questions.map((question, index) => (
              <li key={question.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="mr-auto text-sm font-semibold text-slate-700">
                    Question {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => moveQuestion(index, -1)}
                    disabled={index === 0}
                    aria-label={`Move question ${index + 1} up`}
                    className={smallButtonClass}
                  >
                    <ArrowIcon />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveQuestion(index, 1)}
                    disabled={index === questions.length - 1}
                    aria-label={`Move question ${index + 1} down`}
                    className={smallButtonClass}
                  >
                    <ArrowIcon className="rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeQuestion(question.id)}
                    aria-label={`Delete question ${index + 1}`}
                    className={`${smallButtonClass} hover:border-red-300 hover:bg-red-50 hover:text-red-600`}
                  >
                    <TrashIcon />
                  </button>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <label htmlFor={`text-${question.id}`} className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Question
                    </label>
                    <input
                      id={`text-${question.id}`}
                      value={question.text}
                      onChange={(event) => patchQuestion(question.id, { text: event.target.value })}
                      placeholder="Enter your question"
                      className={`${inputClass} mt-2`}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`type-${question.id}`} className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Type
                      </label>
                      <select
                        id={`type-${question.id}`}
                        value={question.type}
                        onChange={(event) => changeType(question.id, event.target.value)}
                        className={`${inputClass} mt-2`}
                      >
                        {QUESTION_TYPES.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium text-slate-700">
                      <input
                        type="checkbox"
                        checked={question.required}
                        onChange={(event) => patchQuestion(question.id, { required: event.target.checked })}
                        className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                      />
                      Required
                    </label>
                  </div>

                  {CHOICE_TYPES.has(question.type) && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Options</p>
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center gap-2">
                          <input
                            value={option}
                            onChange={(event) => patchOption(question.id, optionIndex, event.target.value)}
                            placeholder={`Option ${optionIndex + 1}`}
                            aria-label={`Option ${optionIndex + 1} for question ${index + 1}`}
                            className={inputClass}
                          />
                          <button
                            type="button"
                            onClick={() => removeOption(question.id, optionIndex)}
                            disabled={question.options.length === 1}
                            aria-label={`Remove option ${optionIndex + 1} from question ${index + 1}`}
                            className="shrink-0 rounded-lg px-2 py-2 text-xs font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addOption(question.id)}
                        className="rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                      >
                        Add option
                      </button>
                    </div>
                  )}

                  {question.type === "rating" && (
                    <p className="text-sm text-slate-500">Respondents choose a rating from 1 to 5.</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        <button
          type="button"
          onClick={() => setQuestions((current) => [...current, makeQuestion()])}
          className="flex w-full items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-4 text-sm font-semibold text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        >
          Add question
        </button>

        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">Ready to share your form?</p>
            <button
              type="button"
              onClick={publishForm}
              disabled={publishing}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {publishing && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z" />
                </svg>
              )}
              {publishing ? "Publishing..." : "Publish"}
            </button>
          </div>

          {publishError && (
            <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {publishError}
            </p>
          )}

          {shareUrl && (
            <div className="mt-5 space-y-3 border-t border-slate-200 pt-5">
              <label htmlFor="share-url" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Shareable link
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="share-url"
                  value={shareUrl}
                  readOnly
                  onFocus={(event) => event.target.select()}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={copyLink}
                  className="shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  {copied ? "Copied" : "Copy link"}
                </button>
              </div>
              {copyError && (
                <p role="alert" className="text-sm text-red-600">{copyError}</p>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300"
              >
                Share on WhatsApp
              </a>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
