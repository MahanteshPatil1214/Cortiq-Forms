"use client"

import { useEffect, useReducer, useRef, useState } from "react"
import { useParams } from "next/navigation"

import Button from "../../../components/ui/Button"
import Card from "../../../components/ui/Card"
import Input from "../../../components/ui/Input"
import { splitFormData } from "../../../lib/formSchema.mjs"
import { responsePayload, submitReducer } from "../../../lib/responseSubmit.mjs"
import { supabase } from "../../../lib/supabase"

const DEVANAGARI = /[\u0900-\u097F]/

function isHindi(text) {
  return DEVANAGARI.test(text || "")
}

function optionList(question) {
  if (!Array.isArray(question?.options)) return []
  return question.options.filter((option) => String(option).trim() !== "")
}

function hasAnswer(question, value) {
  if (value === undefined || value === null || value === "") return false
  if (Array.isArray(value)) return value.length > 0
  return true
}

function answerText(question, value) {
  if (!hasAnswer(question, value)) return ""
  if (Array.isArray(value)) return value.join(", ")
  if (question.type === "rating") return `${value} / 5`
  return String(value)
}

function inputHints(questionText) {
  const lower = String(questionText || "").toLowerCase()
  if (lower.includes("email")) return { inputMode: "email", autoComplete: "email" }
  if (lower.includes("phone") || lower.includes("mobile") || lower.includes("whatsapp")) {
    return { inputMode: "tel", autoComplete: "tel" }
  }
  if (lower.includes("name")) return { inputMode: "text", autoComplete: "name" }
  if (lower.includes("age") || lower.includes("pin") || lower.includes("year")) {
    return { inputMode: "numeric", autoComplete: "off" }
  }
  return { inputMode: "text", autoComplete: "off" }
}

function scrollFocusedIntoView(event) {
  const target = event.currentTarget
  if (!target || typeof target.scrollIntoView !== "function") return
  setTimeout(() => {
    target.scrollIntoView({ block: "center", behavior: "smooth" })
  }, 120)
}

function Shell({ children }) {
  return (
    <main className="flex min-h-screen min-h-[100dvh] flex-col bg-paper text-ink">
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-6 sm:px-6">
        {children}
      </div>
    </main>
  )
}

export default function PublicFormPage() {
  const { id } = useParams()
  const [status, setStatus] = useState("loading")
  const [title, setTitle] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [questions, setQuestions] = useState([])
  const [step, setStep] = useState(0)
  const [phase, setPhase] = useState("form")
  const [answers, setAnswers] = useState({})
  const [hint, setHint] = useState("")
  const [direction, setDirection] = useState("forward")
  const [submitState, dispatchSubmit] = useReducer(submitReducer, {
    status: "idle",
    error: "",
  })
  const timerRef = useRef(null)
  const submitLockRef = useRef(false)

  useEffect(() => {
    let active = true

    async function loadForm() {
      const { data, error } = await supabase
        .from("forms")
        .select("title, questions")
        .eq("id", id)
        .single()

      if (!active) return

      if (error || !data) {
        setStatus("not-found")
        return
      }

      const { formDescription: parsedDesc, questions: parsed } = splitFormData(data.questions)

      if (!Array.isArray(parsed) || parsed.length === 0) {
        setStatus("not-found")
        return
      }

      setTitle(data.title || "Untitled form")
      setFormDescription(parsedDesc)
      setQuestions(parsed)
      setStatus("ready")
    }

    loadForm().catch(() => {
      if (active) setStatus("not-found")
    })

    return () => {
      active = false
    }
  }, [id])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function setAnswer(questionId, value) {
    setAnswers((current) => ({ ...current, [questionId]: value }))
    setHint("")
  }

  function goToStep(nextStep, moveDirection) {
    clearTimeout(timerRef.current)
    setDirection(moveDirection)
    setStep(nextStep)
    setHint("")
  }

  function goNext() {
    clearTimeout(timerRef.current)
    if (step < questions.length - 1) goToStep(step + 1, "forward")
    else setPhase("review")
  }

  function handleNext() {
    const question = questions[step]
    if (!question) return

    if (question.required && !hasAnswer(question, answers[question.id])) {
      setHint("Please add an answer to continue — it will only take a moment.")
      return
    }

    goNext()
  }

  function handleBack() {
    clearTimeout(timerRef.current)
    setHint("")
    if (phase === "review") {
      setDirection("back")
      setPhase("form")
      return
    }
    if (step > 0) goToStep(step - 1, "back")
  }

  function selectAndAdvance(question, value) {
    setAnswer(question.id, value)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      if (step < questions.length - 1) goToStep(step + 1, "forward")
      else setPhase("review")
    }, 250)
  }

  function toggleCheckbox(question, option) {
    const current = answers[question.id]
    const selected = Array.isArray(current) ? current : []
    const next = selected.includes(option)
      ? selected.filter((item) => item !== option)
      : [...selected, option]
    setAnswer(question.id, next)
  }

  function editFromReview(index) {
    clearTimeout(timerRef.current)
    setDirection("back")
    setPhase("form")
    setStep(index)
    setHint("")
  }

  async function submit() {
    if (submitLockRef.current || phase === "done" || submitState.status === "submitting") return

    clearTimeout(timerRef.current)
    submitLockRef.current = true
    dispatchSubmit({ type: submitState.status === "error" ? "retry" : "start" })

    try {
      const { error } = await supabase.from("responses").insert(responsePayload(id, answers))
      if (error) {
        dispatchSubmit({
          type: "failure",
          message: "We couldn't save your answers just yet. Please try again.",
        })
        return
      }

      dispatchSubmit({ type: "success" })
      setPhase("done")
    } catch {
      dispatchSubmit({
        type: "failure",
        message: "We couldn't reach the server. Please check your connection and try again.",
      })
    } finally {
      submitLockRef.current = false
    }
  }

  if (status === "loading") {
    return (
      <Shell>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <span className="h-9 w-9 animate-spin rounded-full border-4 border-line border-t-ink" />
          <p className="text-base font-medium text-mut">Opening your form…</p>
        </div>
      </Shell>
    )
  }

  if (status === "not-found") {
    return (
      <Shell>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-sm font-semibold text-mut">Cortiq Forms</p>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Form not found</h1>
          <p className="mt-3 max-w-md text-base text-mut">
            This link may have expired or the form was removed. Please check the link and try again.
          </p>
        </div>
      </Shell>
    )
  }

  const question = questions[step]
  const value = answers[question?.id]
  const progress = phase === "form" ? ((step + 1) / questions.length) * 100 : 100
  const hints = inputHints(question?.text)
  const questionHindi = isHindi(question?.text)

  return (
    <main className="flex min-h-screen min-h-[100dvh] flex-col bg-paper text-ink">
      <div className="sticky top-0 z-20 bg-paper">
        <div className="h-1.5 w-full bg-accent-soft">
          <div
            className="h-full bg-ink transition-[width] duration-200 ease-out motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-mut sm:px-6">
          <span className="truncate font-georgia text-ink">{title}</span>
          <span className="shrink-0 rounded-full border border-line bg-cream px-3 py-0.5 text-sm font-semibold text-ink">
            {phase === "form" ? `${step + 1} of ${questions.length}` : phase === "review" ? "Review" : "Done"}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div
          key={`${phase}-${step}`}
          className={`mx-auto flex min-h-full w-full max-w-xl flex-col justify-center ${
            direction === "back" ? "animate-step-back" : "animate-step-in"
          }`}
        >
          {phase === "form" && (
            <div className="space-y-6">
              {step === 0 && formDescription && formDescription.trim() !== "" && (
                <p
                  lang={isHindi(formDescription) ? "hi" : undefined}
                  className={`rounded-xl border border-line bg-cream px-4 py-3 text-base text-mut ${
                    isHindi(formDescription) ? "font-devanagari leading-[1.5]" : "font-georgia leading-relaxed"
                  }`}
                >
                  {formDescription}
                </p>
              )}
              <div>
                <p className="text-sm font-medium text-mut">Question {step + 1}</p>
                <h1
                  lang={questionHindi ? "hi" : undefined}
                  className={`mt-2 break-words text-[26px] text-ink sm:text-[32px] ${
                    questionHindi ? "font-devanagari leading-[1.5]" : "font-georgia leading-[1.25]"
                  }`}
                >
                  {question.text || "Untitled question"}
                  {question.required && <span className="ml-1.5 text-ink">*</span>}
                </h1>
                {question.description && String(question.description).trim() !== "" && (
                  <p
                    lang={isHindi(question.description) ? "hi" : undefined}
                    className={`mt-2 break-words text-base text-mut ${
                      isHindi(question.description) ? "font-devanagari leading-[1.5]" : "font-georgia leading-relaxed"
                    }`}
                  >
                    {question.description}
                  </p>
                )}
              </div>

              {question.type === "short" && (
                <div className="space-y-2">
                  <Input
                    value={value || ""}
                    inputMode={hints.inputMode}
                    autoComplete={hints.autoComplete}
                    enterKeyHint={step === questions.length - 1 ? "done" : "next"}
                    onFocus={scrollFocusedIntoView}
                    onChange={(event) => setAnswer(question.id, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault()
                        handleNext()
                      }
                    }}
                    placeholder="Type your answer"
                    aria-label="Your answer"
                    className="min-h-[52px] text-base sm:text-lg"
                  />
                  <p className="hidden text-sm text-mut sm:block">Press Enter to continue</p>
                </div>
              )}

              {question.type === "paragraph" && (
                <textarea
                  value={value || ""}
                  onFocus={scrollFocusedIntoView}
                  onChange={(event) => setAnswer(question.id, event.target.value)}
                  rows={4}
                  placeholder="Type your answer"
                  aria-label="Your answer"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-base text-ink placeholder:text-muted transition-colors duration-150 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15 motion-reduce:transition-none sm:text-lg"
                />
              )}

              {question.type === "multiple" && (
                <div className="space-y-2.5">
                  {optionList(question).map((option, optionIndex) => {
                    const selected = value === option
                    const optionHindi = isHindi(option)
                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        onClick={() => selectAndAdvance(question, option)}
                        aria-pressed={selected}
                        className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 motion-reduce:transition-none ${
                          selected
                            ? "border-2 border-ink bg-ink text-white"
                            : "border-line bg-surface text-ink"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                            selected ? "bg-white text-ink" : "bg-accent-soft text-ink"
                          }`}
                        >
                          {optionIndex + 1}
                        </span>
                        <span
                          lang={optionHindi ? "hi" : undefined}
                          className={`break-words ${optionHindi ? "leading-[1.5]" : "leading-snug"}`}
                        >
                          {option}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {question.type === "checkboxes" && (
                <div className="space-y-2.5">
                  {optionList(question).map((option, optionIndex) => {
                    const selected = Array.isArray(value) && value.includes(option)
                    const optionHindi = isHindi(option)
                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        onClick={() => toggleCheckbox(question, option)}
                        aria-pressed={selected}
                        className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 motion-reduce:transition-none ${
                          selected
                            ? "border-2 border-ink bg-ink text-white"
                            : "border-line bg-surface text-ink"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm font-semibold ${
                            selected ? "bg-white text-ink" : "bg-accent-soft text-ink"
                          }`}
                        >
                          {selected ? (
                            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="m4 10 4 4 8-8" />
                            </svg>
                          ) : (
                            optionIndex + 1
                          )}
                        </span>
                        <span
                          lang={optionHindi ? "hi" : undefined}
                          className={`break-words ${optionHindi ? "leading-[1.5]" : "leading-snug"}`}
                        >
                          {option}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {question.type === "dropdown" && (
                <select
                  value={value || ""}
                  onFocus={scrollFocusedIntoView}
                  onChange={(event) => setAnswer(question.id, event.target.value)}
                  aria-label="Your answer"
                  className="min-h-[52px] w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15 sm:text-lg"
                >
                  <option value="">Select an option</option>
                  {optionList(question).map((option, optionIndex) => (
                    <option key={optionIndex} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              )}

              {question.type === "rating" && (
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => {
                    const selected = value === rating
                    return (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => selectAndAdvance(question, rating)}
                        aria-pressed={selected}
                        className={`flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border text-lg font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 motion-reduce:transition-none ${
                          selected
                            ? "border-2 border-ink bg-ink text-white"
                            : "border-line bg-surface text-ink"
                        }`}
                      >
                        {rating}
                      </button>
                    )
                  })}
                </div>
              )}

              {hint && (
                <p role="status" className="rounded-xl border border-line bg-cream px-4 py-3 text-base font-medium text-ink">
                  {hint}
                </p>
              )}
            </div>
          )}

          {phase === "review" && (
            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium text-mut">Almost there</p>
                <h1 className="mt-1 font-display text-3xl text-ink sm:text-4xl">
                  Review your answers
                </h1>
                <p className="mt-2 text-base text-mut">Tap Edit to change anything before submitting.</p>
              </div>
              <div className="space-y-2.5">
                {questions.map((item, index) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-mut">Question {index + 1}</p>
                        <p
                          lang={isHindi(item.text) ? "hi" : undefined}
                          className={`mt-1 break-words text-base font-semibold text-ink ${
                            isHindi(item.text) ? "font-devanagari" : "font-georgia"
                          }`}
                        >
                          {item.text || "Untitled question"}
                        </p>
                        <p className="mt-1 break-words text-sm text-mut">
                          {answerText(item, answers[item.id]) || "No answer"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => editFromReview(index)}
                        disabled={submitState.status === "submitting"}
                        className="min-h-[44px] shrink-0 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Edit
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              {submitState.status === "error" && (
                <div role="alert" className="rounded-xl border border-line bg-cream px-4 py-4">
                  <p className="text-base font-semibold text-ink">{submitState.error}</p>
                  <Button onClick={submit} className="mt-3 w-full sm:w-auto">
                    Try again
                  </Button>
                </div>
              )}
            </div>
          )}

          {phase === "done" && (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-ink text-white">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-9" />
                </svg>
              </div>
              <h1 className="mt-5 font-display text-4xl text-ink">Thank you!</h1>
              <p className="mt-2 text-base text-mut">Your response has been recorded.</p>
            </div>
          )}
        </div>
      </div>

      {phase !== "done" && (
        <div
          className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-4 pt-3 backdrop-blur-sm sm:px-6"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex w-full max-w-xl items-center gap-3">
            {!(phase === "form" && step === 0) && (
              <Button
                variant="secondary"
                onClick={handleBack}
                disabled={submitState.status === "submitting"}
                className="min-h-[48px] px-5"
              >
                Back
              </Button>
            )}
            {phase === "form" && (
              <Button onClick={handleNext} className="min-h-[48px] flex-1 sm:ml-auto sm:flex-none sm:min-w-[140px]">
                {step === questions.length - 1 ? "Review" : "Next"}
              </Button>
            )}
            {phase === "review" &&
              (submitState.status === "submitting" ? (
                <Button disabled aria-busy="true" className="min-h-[48px] flex-1 sm:ml-auto sm:flex-none sm:min-w-[160px]">
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                  Submitting…
                </Button>
              ) : (
                <Button onClick={submit} className="min-h-[48px] flex-1 sm:ml-auto sm:flex-none sm:min-w-[160px]">
                  Submit
                </Button>
              ))}
          </div>
        </div>
      )}
    </main>
  )
}
