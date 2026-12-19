"use client"

import { useState } from "react"

import Button from "../../components/ui/Button"
import Card from "../../components/ui/Card"
import Input from "../../components/ui/Input"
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
      <p className="mb-4 text-lg font-bold leading-snug text-ink">
        {index + 1}. {question.text || "Untitled question"}
        {question.required && <span className="ml-1 text-accent">*</span>}
      </p>

      {question.type === "short" && <Input readOnly placeholder="Your answer" />}

      {question.type === "paragraph" && (
        <textarea
          readOnly
          rows={3}
          placeholder="Your answer"
          className="w-full resize-none rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70"
        />
      )}

      {(question.type === "multiple" || question.type === "checkboxes") && (
        <div className="space-y-2">
          {visibleOptions.map((option, optionIndex) => (
            <div key={optionIndex} className="flex items-center gap-2 text-sm text-muted">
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
        <div className="flex min-h-12 items-center justify-between rounded-2xl border border-line bg-surface px-4 text-sm text-muted">
          <span className="truncate">{options[0] || "Select an option"}</span>
          <Icon className="h-4 w-4">{chevronIcon}</Icon>
        </div>
      )}

      {question.type === "rating" && (
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <span
              key={rating}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-sm text-muted"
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
    <Card className="lg:sticky lg:top-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Live preview</h2>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">
          {questions.length} questions
        </span>
      </div>

      <div className="rounded-[2.25rem] border-[8px] border-ink bg-surface p-2 shadow-lift">
        <div className="flex h-5 items-center justify-center rounded-t-2xl bg-ink">
          <span className="h-1.5 w-12 rounded-full bg-surface/30" />
        </div>
        <div className="bg-accent px-5 py-6 text-white">
          <p className="break-words text-xl font-bold leading-tight">{title || "Untitled form"}</p>
          <p className="mt-2 text-xs text-white/80">Powered by Cortiq Forms</p>
        </div>
        <div className="bg-cream p-4">
          <div className="h-1 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-200 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs font-semibold text-muted">
            {questions.length > 0 ? `${step + 1} of ${questions.length}` : "0 of 0"}
          </p>
          <div className="flex min-h-[268px] flex-col justify-center">
            {question ? (
              <PreviewQuestion key={question.id} question={question} index={step} />
            ) : (
              <p className="text-center text-sm text-muted">Add a question to see it here.</p>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => movePreview(-1)}
              disabled={step === 0 || questions.length === 0}
              aria-label="Previous preview question"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-200 hover:border-accent hover:text-accent-strong disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <Icon className="h-4 w-4">{leftIcon}</Icon>
            </button>
            <button
              type="button"
              onClick={() => movePreview(1)}
              disabled={step >= questions.length - 1 || questions.length === 0}
              aria-label="Next preview question"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-200 hover:border-accent hover:text-accent-strong disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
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
  const [title, setTitle] = useState("Untitled form")
  const [questions, setQuestions] = useState(() => [makeQuestion("short", "q-1")])
  const [openQuestionId, setOpenQuestionId] = useState("q-1")
  const [activeTab, setActiveTab] = useState("edit")
  const [draggedId, setDraggedId] = useState(null)
  const [dragOverId, setDragOverId] = useState(null)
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
    <main className="min-h-screen bg-cream px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Cortiq Forms</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Build your form</h1>
            <p className="mt-1 text-base text-muted">Design it once, share it anywhere.</p>
          </div>
          <Button onClick={publishForm} disabled={publishing} className="w-full sm:w-auto">
            {publishing && (
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z" />
              </svg>
            )}
            {publishing ? "Publishing..." : "Publish form"}
          </Button>
        </header>

        {(publishError || shareUrl) && (
          <Card>
            {publishError && (
              <p role="alert" className="rounded-2xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent-strong">
                {publishError}
              </p>
            )}
            {shareUrl && (
              <div className="space-y-3">
                <label htmlFor="share-url" className="block text-xs font-bold uppercase tracking-wide text-muted">
                  Shareable link
                </label>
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
                  className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 motion-reduce:transition-none"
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
              className={`min-h-12 flex-1 rounded-2xl text-sm font-semibold transition-all duration-200 motion-reduce:transition-none ${
                activeTab === tab ? "bg-accent text-white shadow-soft" : "text-muted"
              }`}
            >
              {tab === "edit" ? "Edit" : "Preview"}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className={`${activeTab === "edit" ? "block" : "hidden"} lg:block`}>
            <Card className="space-y-6">
              <div>
                <label htmlFor="form-title" className="block text-xs font-bold uppercase tracking-wide text-muted">
                  Form title
                </label>
                <Input
                  id="form-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Customer feedback"
                  className="mt-2 text-xl font-semibold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-ink">Questions</h2>
                  <span className="text-sm text-muted">{questions.length}</span>
                </div>

                {questions.length === 0 ? (
                  <p className="mt-3 rounded-2xl border border-dashed border-line p-6 text-center text-sm text-muted">
                    No questions yet. Add one below.
                  </p>
                ) : (
                  <ol className="mt-3 space-y-2">
                    {questions.map((question, index) => (
                      <li
                        key={question.id}
                        onDragOver={(event) => handleDragOver(event, question.id)}
                        onDrop={(event) => handleDrop(event, question.id)}
                        className={`rounded-2xl border bg-surface transition-all duration-200 motion-reduce:transition-none ${
                          dragOverId === question.id && draggedId !== question.id
                            ? "border-accent shadow-lift"
                            : "border-line shadow-soft"
                        } ${draggedId === question.id ? "opacity-50" : ""}`}
                      >
                        <div
                          draggable
                          role="button"
                          tabIndex={0}
                          aria-expanded={openQuestionId === question.id}
                          onDragStart={(event) => handleDragStart(event, question.id)}
                          onDragEnd={handleDragEnd}
                          onClick={() => toggleQuestion(question.id)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault()
                              toggleQuestion(question.id)
                            }
                          }}
                          className="flex cursor-grab items-center gap-2 rounded-2xl p-3 active:cursor-grabbing"
                        >
                          <span className="text-muted">
                            <Icon>{gripIcon}</Icon>
                          </span>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-sm font-bold text-accent-strong">
                            {index + 1}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                            {question.text || "Untitled question"}
                          </span>
                          <span className="hidden rounded-full bg-cream px-2 py-1 text-xs text-muted sm:inline">
                            {typeLabel(question.type)}
                          </span>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation()
                              removeQuestion(question.id)
                            }}
                            aria-label={`Delete question ${index + 1}`}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-muted transition-all duration-200 hover:bg-accent-soft hover:text-accent-strong motion-reduce:transition-none"
                          >
                            <Icon className="h-4 w-4">{trashIcon}</Icon>
                          </button>
                          <Icon
                            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none ${
                              openQuestionId === question.id ? "rotate-180" : ""
                            }`}
                          >
                            {chevronIcon}
                          </Icon>
                        </div>

                        {openQuestionId === question.id && (
                          <div className="space-y-4 border-t border-line px-3 pb-4 pt-4 sm:px-4">
                            <div>
                              <label htmlFor={`text-${question.id}`} className="block text-xs font-bold uppercase tracking-wide text-muted">
                                Question
                              </label>
                              <Input
                                id={`text-${question.id}`}
                                value={question.text}
                                onChange={(event) => patchQuestion(question.id, { text: event.target.value })}
                                placeholder="Enter your question"
                                className="mt-2"
                              />
                            </div>

                            <div className="space-y-3">
                              <div>
                                <p className="text-xs font-bold uppercase tracking-wide text-muted">Type</p>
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
                                        className={`flex min-h-12 items-center gap-2 rounded-2xl border px-3 text-sm font-semibold transition-all duration-200 motion-reduce:transition-none ${
                                          active
                                            ? "border-accent bg-accent-soft text-accent-strong"
                                            : "border-line bg-surface text-muted hover:border-accent hover:text-accent-strong"
                                        }`}
                                      >
                                        <Icon className="h-4 w-4">{meta.icon}</Icon>
                                        <span>{meta.label}</span>
                                      </button>
                                    )
                                  })}
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <label className="flex min-h-12 flex-1 items-center gap-2 text-sm font-semibold text-ink">
                                  <input
                                    type="checkbox"
                                    checked={question.required}
                                    onChange={(event) => patchQuestion(question.id, { required: event.target.checked })}
                                    className="h-5 w-5 rounded-md border-line accent-accent"
                                  />
                                  Required
                                </label>
                                <div className="flex gap-1 lg:hidden">
                                  <button
                                    type="button"
                                    onClick={() => moveQuestion(index, -1)}
                                    disabled={index === 0}
                                    aria-label={`Move question ${index + 1} up`}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl text-muted transition-all duration-200 hover:bg-accent-soft hover:text-accent-strong disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
                                  >
                                    <Icon className="h-4 w-4">{upIcon}</Icon>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => moveQuestion(index, 1)}
                                    disabled={index === questions.length - 1}
                                    aria-label={`Move question ${index + 1} down`}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl text-muted transition-all duration-200 hover:bg-accent-soft hover:text-accent-strong disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
                                  >
                                    <Icon className="h-4 w-4 rotate-180">{upIcon}</Icon>
                                  </button>
                                </div>
                              </div>
                            </div>

                            {CHOICE_TYPES.has(question.type) && (
                              <div className="space-y-2">
                                <p className="text-xs font-bold uppercase tracking-wide text-muted">Options</p>
                                {question.options.map((option, optionIndex) => (
                                  <div key={optionIndex} className="flex items-center gap-2">
                                    <Input
                                      value={option}
                                      onChange={(event) => patchOption(question.id, optionIndex, event.target.value)}
                                      placeholder={`Option ${optionIndex + 1}`}
                                      aria-label={`Option ${optionIndex + 1} for question ${index + 1}`}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => removeOption(question.id, optionIndex)}
                                      disabled={question.options.length === 1}
                                      aria-label={`Remove option ${optionIndex + 1} from question ${index + 1}`}
                                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-muted transition-all duration-200 hover:bg-accent-soft hover:text-accent-strong disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
                                    >
                                      <Icon className="h-4 w-4">{trashIcon}</Icon>
                                    </button>
                                  </div>
                                ))}
                                <Button variant="ghost" onClick={() => addOption(question.id)}>
                                  Add option
                                </Button>
                              </div>
                            )}

                            {question.type === "rating" && (
                              <p className="text-sm text-muted">Respondents choose a rating from 1 to 5.</p>
                            )}
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="border-t border-line pt-5">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">Add a question</p>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {TYPE_META.map((meta) => (
                    <Button
                      key={meta.value}
                      variant="secondary"
                      onClick={() => addQuestion(meta.value)}
                      aria-label={`Add ${meta.label} question`}
                      className="flex-col px-2 py-3 text-xs"
                    >
                      <Icon>{meta.icon}</Icon>
                      <span>{meta.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className={`${activeTab === "preview" ? "block" : "hidden"} lg:block`}>
            <PhonePreview title={title} questions={questions} />
          </div>
        </div>
      </div>
    </main>
  )
}
