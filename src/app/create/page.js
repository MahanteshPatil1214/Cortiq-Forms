"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import BrandMark from "../../components/ui/BrandMark"
import Button from "../../components/ui/Button"
import Card from "../../components/ui/Card"
import Input from "../../components/ui/Input"
import UserMenu from "../../components/ui/UserMenu"
import { supabase } from "../../lib/supabase"

function Icon({ children, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const TYPE_META = [
  {
    value: "short",
    label: "Text",
    icon: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h11" />
        <path d="M4 17h7" />
      </>
    ),
  },
  {
    value: "paragraph",
    label: "Paragraph",
    icon: (
      <>
        <path d="M4 6h16" />
        <path d="M4 10h16" />
        <path d="M4 14h16" />
        <path d="M4 18h9" />
      </>
    ),
  },
  {
    value: "multiple",
    label: "Choice",
    icon: (
      <>
        <circle cx="7" cy="8" r="2.5" />
        <path d="M13 8h7" />
        <circle cx="7" cy="16" r="2.5" />
        <path d="M13 16h7" />
      </>
    ),
  },
  {
    value: "checkboxes",
    label: "Checkboxes",
    icon: (
      <>
        <rect x="4.5" y="5.5" width="5" height="5" rx="1.5" />
        <path d="M13 8h7" />
        <rect x="4.5" y="14.5" width="5" height="5" rx="1.5" />
        <path d="M13 17h7" />
      </>
    ),
  },
  {
    value: "dropdown",
    label: "Dropdown",
    icon: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
        <path d="m9 11 3 3 3-3" />
      </>
    ),
  },
  {
    value: "rating",
    label: "Rating",
    icon: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.2 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.2 5.9-.9L12 3.5Z" />,
  },
]

const CHOICE_TYPES = new Set(["multiple", "checkboxes", "dropdown"])

const gripIcon = (
  <>
    <circle cx="9" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="18" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="18" r="1" fill="currentColor" stroke="none" />
  </>
)

const trashIcon = (
  <>
    <path d="M4 7h16" />
    <path d="M10 4h4" />
    <path d="M6 7l1 13h10l1-13" />
    <path d="M10 11v5M14 11v5" />
  </>
)

const closeIcon = (
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>
)

const chevronIcon = <path d="m6 9 6 6 6-6" />
const upIcon = <path d="m6 14 6-6 6 6" />
const leftIcon = <path d="m14 6-6 6 6 6" />
const rightIcon = <path d="m10 6 6 6-6 6" />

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

function typeLabel(type) {
  const meta = TYPE_META.find((item) => item.value === type)
  return meta ? meta.label : "Question"
}

function PreviewQuestion({ question, index }) {
  const options = question.options.filter((option) => option.trim() !== "")
  const visibleOptions = options.length > 0 ? options : ["Option 1", "Option 2"]

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
      <p className="mb-4 font-display text-lg font-bold leading-snug text-fg">
        {index + 1}. {question.text || "Untitled question"}
        {question.required && <span className="ml-1 text-accent">*</span>}
      </p>

      {question.type === "short" && <Input readOnly placeholder="Your answer" />}

      {question.type === "paragraph" && (
        <textarea
          readOnly
          rows={3}
          placeholder="Your answer"
          className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg placeholder:text-mut/70"
        />
      )}

      {(question.type === "multiple" || question.type === "checkboxes") && (
        <div className="space-y-2">
          {visibleOptions.map((option, optionIndex) => (
            <div key={optionIndex} className="flex items-center gap-2 text-sm text-mut">
              <span
                className={`h-4 w-4 shrink-0 border border-line ${
                  question.type === "multiple" ? "rounded-full" : "rounded-md"
                }`}
              />
              <span className="truncate">{option}</span>
            </div>
          ))}
        </div>
      )}

      {question.type === "dropdown" && (
        <div className="flex min-h-12 items-center justify-between rounded-xl border border-line bg-surface px-4 text-sm text-mut">
          <span className="truncate">{options[0] || "Select an option"}</span>
          <Icon className="h-4 w-4">{chevronIcon}</Icon>
        </div>
      )}

      {question.type === "rating" && (
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <span
              key={rating}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line font-display text-sm font-bold text-mut"
            >
              {rating}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function PhonePreview({ title, questions }) {
  const [previewStep, setPreviewStep] = useState(0)
  const lastStep = Math.max(questions.length - 1, 0)
  const step = Math.min(previewStep, lastStep)
  const question = questions[step]
  const progress = questions.length > 0 ? ((step + 1) / questions.length) * 100 : 0

  function movePreview(direction) {
    setPreviewStep((current) => {
      const base = Math.min(current, lastStep)
      const target = base + direction
      if (target < 0 || target >= questions.length) return base
      return target
    })
  }

  return (
    <Card className="lg:sticky lg:top-24">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-mut">Live preview</h2>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          {questions.length} {questions.length === 1 ? "question" : "questions"}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-line bg-cream/60 px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span className="truncate">{title || "Untitled form"}</span>
          </div>
          <span className="text-xs font-semibold text-muted">
            {questions.length > 0 ? `${step + 1} of ${questions.length}` : "0 of 0"}
          </span>
        </div>
        <div className="h-1 w-full bg-line/60">
          <div
            className="h-full bg-accent transition-[width] duration-200 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="bg-cream/30 p-4">
          <div className="flex min-h-[268px] flex-col justify-center">
            {question ? (
              <PreviewQuestion key={question.id} question={question} index={step} />
            ) : (
              <p className="text-center text-sm text-mut">Add a question to see it here.</p>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => movePreview(-1)}
              disabled={step === 0 || questions.length === 0}
              aria-label="Previous preview question"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-mut transition-all duration-200 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <Icon className="h-4 w-4">{leftIcon}</Icon>
            </button>
            <button
              type="button"
              onClick={() => movePreview(1)}
              disabled={step >= questions.length - 1 || questions.length === 0}
              aria-label="Next preview question"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-mut transition-all duration-200 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <Icon className="h-4 w-4">{rightIcon}</Icon>
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default function CreatePage() {
  const router = useRouter()
  const [title, setTitle] = useState("Untitled form")
  const [questions, setQuestions] = useState(() => [makeQuestion("short", "q-1")])
  const [openQuestionId, setOpenQuestionId] = useState("q-1")
  const [activeTab, setActiveTab] = useState("edit")
  const [draggedId, setDraggedId] = useState(null)
  const [dragOverId, setDragOverId] = useState(null)
  const [publishing, setPublishing] = useState(false)
  const [publishError, setPublishError] = useState("")
  const [publishedId, setPublishedId] = useState("")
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
        const next = { ...question, type, options }
        if (type !== "short") delete next.is_label
        return next
      })
    )
  }

  function toggleLabelQuestion(id) {
    setQuestions((current) =>
      current.map((question) => {
        if (question.id === id) {
          if (question.is_label) {
            const next = { ...question }
            delete next.is_label
            return next
          }
          return { ...question, is_label: true }
        }
        if (question.is_label) {
          const next = { ...question }
          delete next.is_label
          return next
        }
        return question
      })
    )
  }

  function addQuestion(type) {
    const question = makeQuestion(type)
    setQuestions((current) => [...current, question])
    setOpenQuestionId(question.id)
    setActiveTab("edit")
  }

  function toggleQuestion(id) {
    setOpenQuestionId((current) => (current === id ? null : id))
  }

  function removeQuestion(id) {
    setQuestions((current) => current.filter((question) => question.id !== id))
    if (openQuestionId === id) setOpenQuestionId(null)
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

  function handleDragStart(event, id) {
    setDraggedId(id)
    event.dataTransfer.effectAllowed = "move"
    event.dataTransfer.setData("text/plain", id)
  }

  function handleDragOver(event, id) {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
    if (id !== draggedId) setDragOverId(id)
  }

  function handleDrop(event, targetId) {
    event.preventDefault()
    const sourceId = draggedId || event.dataTransfer.getData("text/plain")

    if (sourceId && sourceId !== targetId) {
      setQuestions((current) => {
        const from = current.findIndex((question) => question.id === sourceId)
        const to = current.findIndex((question) => question.id === targetId)
        if (from === -1 || to === -1) return current
        const reordered = [...current]
        const [moved] = reordered.splice(from, 1)
        reordered.splice(to, 0, moved)
        return reordered
      })
    }

    setDraggedId(null)
    setDragOverId(null)
  }

  function handleDragEnd() {
    setDraggedId(null)
    setDragOverId(null)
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
    setPublishedId("")
    setShareUrl("")
    setCopied(false)
    setCopyError("")

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/login?next=/create")
        return
      }

      const { data, error } = await supabase
        .from("forms")
        .insert({ title, questions, owner_id: user.id })
        .select("id")
        .single()

      if (error) {
        setPublishError(error.message)
        return
      }

      setPublishedId(data.id)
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
    <div className="min-h-screen bg-cream/60 text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-ink"
            >
              <BrandMark className="h-6 w-6" />
              <span className="hidden sm:inline">Cortiq Forms</span>
            </Link>
            <span className="h-4 w-px bg-line" aria-hidden="true" />
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm font-medium text-mut transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span>
              <span>Back to home</span>
            </Link>
            <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />
            <input
              id="form-title"
              aria-label="Form title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Untitled form"
              className="min-w-[150px] rounded-lg border border-transparent bg-transparent px-2 py-1 font-display text-base font-bold text-ink transition-colors hover:border-line focus:border-accent focus:bg-white focus:outline-none sm:text-lg"
            />
            <span className="rounded-full border border-line bg-cream px-3 py-0.5 text-xs font-semibold text-mut">
              {questions.length} {questions.length === 1 ? "question" : "questions"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/forms"
              className="hidden text-sm font-medium text-mut transition-colors hover:text-ink sm:inline-block"
            >
              My forms
            </Link>
            <UserMenu />
            <Button
              variant="primary"
              onClick={publishForm}
              disabled={publishing}
              className="min-h-10 rounded-lg px-4 py-2 text-sm"
            >
              {publishing && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z" />
                </svg>
              )}
              {publishing ? "Publishing..." : "Publish form"}
            </Button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-[1320px] space-y-6">

          {(publishError || shareUrl) && (
            <Card>
              {publishError && (
                <p role="alert" className="rounded-xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent-strong">
                  {publishError}
                </p>
              )}
              {shareUrl && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="share-url" className="block text-xs font-bold uppercase tracking-wide text-mut">
                      Shareable link
                    </label>
                    {publishedId && (
                      <div className="flex items-center gap-3 text-sm font-semibold">
                        <Link href={`/f/${publishedId}`} className="text-accent-strong hover:underline">
                          Open form
                        </Link>
                        <Link href={`/f/${publishedId}/results`} className="text-accent-strong hover:underline">
                          View results
                        </Link>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Input
                      id="share-url"
                      value={shareUrl}
                      readOnly
                      onFocus={(event) => event.target.select()}
                    />
                    <Button variant="secondary" onClick={copyLink}>
                      {copied ? "Copied" : "Copy link"}
                    </Button>
                  </div>
                  {copyError && <p role="alert" className="text-sm text-accent-strong">{copyError}</p>}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 motion-reduce:transition-none"
                  >
                    Share on WhatsApp
                  </a>
                </div>
              )}
            </Card>
          )}

          <div className="flex gap-2 rounded-2xl border border-line bg-surface p-1 shadow-soft lg:hidden">
            {["edit", "preview"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-12 flex-1 rounded-xl text-sm font-semibold transition-all duration-200 motion-reduce:transition-none ${
                  activeTab === tab ? "bg-accent text-white shadow-soft" : "text-mut"
                }`}
              >
                {tab === "edit" ? "Edit" : "Preview"}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className={`${activeTab === "edit" ? "block" : "hidden"} lg:block`}>
              <div className="space-y-4">
                {questions.length === 0 ? (
                  <Card>
                    <p className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-mut">
                      No questions yet. Add one below.
                    </p>
                  </Card>
                ) : (
                  <ol className="space-y-4">
                    {questions.map((question, index) => {
                      const isOpen = openQuestionId === question.id
                      return (
                        <li
                          key={question.id}
                          onDragOver={(event) => handleDragOver(event, question.id)}
                          onDrop={(event) => handleDrop(event, question.id)}
                          className={`rounded-2xl border bg-white transition-all duration-200 motion-reduce:transition-none ${
                            dragOverId === question.id && draggedId !== question.id
                              ? "border-accent shadow-lift"
                              : isOpen
                                ? "border-line shadow-soft"
                                : "border-line shadow-sm"
                          } ${draggedId === question.id ? "opacity-50" : ""}`}
                        >
                          <div
                            draggable
                            role="button"
                            tabIndex={0}
                            aria-expanded={isOpen}
                            onDragStart={(event) => handleDragStart(event, question.id)}
                            onDragEnd={handleDragEnd}
                            onClick={() => toggleQuestion(question.id)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault()
                                toggleQuestion(question.id)
                              }
                            }}
                            className="flex cursor-grab items-center gap-2.5 rounded-2xl px-4 py-3.5 active:cursor-grabbing"
                          >
                            <span className="text-muted">
                              <Icon className="h-4 w-4">{gripIcon}</Icon>
                            </span>
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-ink text-xs font-bold text-white">
                              {index + 1}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-[0.08em] text-mut">
                              {typeLabel(question.type)}
                            </span>
                            {!isOpen && (
                              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                                · {question.text || "Untitled question"}
                              </span>
                            )}
                            {isOpen && <span className="flex-1" />}
                            {question.required && (
                              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                                Required
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                moveQuestion(index, -1)
                              }}
                              disabled={index === 0}
                              aria-label={`Move question ${index + 1} up`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <Icon className="h-4 w-4">{upIcon}</Icon>
                            </button>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                moveQuestion(index, 1)
                              }}
                              disabled={index === questions.length - 1}
                              aria-label={`Move question ${index + 1} down`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <Icon className="h-4 w-4 rotate-180">{upIcon}</Icon>
                            </button>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                removeQuestion(question.id)
                              }}
                              aria-label={`Delete question ${index + 1}`}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Icon className="h-4 w-4">{trashIcon}</Icon>
                            </button>
                          </div>

                          {isOpen && (
                            <div className="space-y-4 border-t border-line/70 px-4 pb-5 pt-4 sm:px-5">
                              <div>
                                <label
                                  htmlFor={`text-${question.id}`}
                                  className="block text-[11px] font-bold uppercase tracking-[0.1em] text-muted"
                                >
                                  Question
                                </label>
                                <Input
                                  id={`text-${question.id}`}
                                  value={question.text}
                                  onChange={(event) => patchQuestion(question.id, { text: event.target.value })}
                                  placeholder="Enter your question"
                                  className="mt-1.5 min-h-11 rounded-lg text-sm font-medium"
                                />
                              </div>

                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                                  Type
                                </p>
                                <div className="mt-2 flex flex-wrap gap-2">
                                  {TYPE_META.map((meta) => {
                                    const active = question.type === meta.value
                                    return (
                                      <button
                                        key={meta.value}
                                        type="button"
                                        onClick={() => changeType(question.id, meta.value)}
                                        aria-label={`Change question type to ${meta.label}`}
                                        aria-pressed={active}
                                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                                          active
                                            ? "border-accent bg-accent-soft text-accent"
                                            : "border-line bg-white text-mut hover:border-slate-300 hover:text-ink"
                                        }`}
                                      >
                                        <span>{meta.label}</span>
                                      </button>
                                    )
                                  })}
                                </div>
                              </div>

                              {CHOICE_TYPES.has(question.type) && (
                                <div className="space-y-2">
                                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                                    Options
                                  </p>
                                  {question.options.map((option, optionIndex) => (
                                    <div key={optionIndex} className="flex items-center gap-2">
                                      <Input
                                        value={option}
                                        onChange={(event) => patchOption(question.id, optionIndex, event.target.value)}
                                        placeholder={`Option ${optionIndex + 1}`}
                                        aria-label={`Option ${optionIndex + 1} for question ${index + 1}`}
                                        className="min-h-10 rounded-lg py-2 text-sm"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => removeOption(question.id, optionIndex)}
                                        disabled={question.options.length === 1}
                                        aria-label={`Remove option ${optionIndex + 1} from question ${index + 1}`}
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                                      >
                                        <Icon className="h-3.5 w-3.5">{closeIcon}</Icon>
                                      </button>
                                    </div>
                                  ))}
                                  <button
                                    type="button"
                                    onClick={() => addOption(question.id)}
                                    className="pt-1 text-xs font-semibold text-accent hover:underline"
                                  >
                                    + Add option
                                  </button>
                                </div>
                              )}

                              {question.type === "rating" && (
                                <p className="text-sm text-mut">Respondents choose a rating from 1 to 5.</p>
                              )}

                              {question.type === "short" && (
                                <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream/50 px-3.5 py-2.5">
                                  <span id={`label-switch-${question.id}`} className="text-xs font-semibold text-ink">
                                    Use this answer as the respondent&apos;s name
                                  </span>
                                  <button
                                    type="button"
                                    role="switch"
                                    aria-checked={Boolean(question.is_label)}
                                    aria-labelledby={`label-switch-${question.id}`}
                                    onClick={() => toggleLabelQuestion(question.id)}
                                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 ${
                                      question.is_label
                                        ? "border-ink bg-ink"
                                        : "border-line bg-white"
                                    }`}
                                  >
                                    <span
                                      className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-150 ${
                                        question.is_label
                                          ? "translate-x-5 bg-white"
                                          : "translate-x-1 bg-slate-400"
                                      }`}
                                    />
                                  </button>
                                </div>
                              )}

                              <div className="flex justify-end border-t border-line/60 pt-3">
                                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
                                  <input
                                    type="checkbox"
                                    checked={question.required}
                                    onChange={(event) => patchQuestion(question.id, { required: event.target.checked })}
                                    className="h-4 w-4 rounded border-line accent-accent"
                                  />
                                  Required
                                </label>
                              </div>
                            </div>
                          )}
                        </li>
                      )
                    })}
                  </ol>
                )}

                <Card className="p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                    Add a question
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {TYPE_META.map((meta) => (
                      <Button
                        key={meta.value}
                        variant="secondary"
                        onClick={() => addQuestion(meta.value)}
                        aria-label={`Add ${meta.label} question`}
                        className="min-h-11 flex-col rounded-xl px-2 py-2.5 text-xs"
                      >
                        <Icon className="h-4 w-4">{meta.icon}</Icon>
                        <span>{meta.label}</span>
                      </Button>
                    ))}
                  </div>
                </Card>
              </div>
            </div>

            <div className={`${activeTab === "preview" ? "block" : "hidden"} lg:block`}>
              <PhonePreview title={title} questions={questions} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
