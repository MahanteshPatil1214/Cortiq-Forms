"use client"

import { useEffect, useReducer, useRef, useState } from "react"
import { useParams } from "next/navigation"

import Button from "../../../components/ui/Button"
import Card from "../../../components/ui/Card"
import Input from "../../../components/ui/Input"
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

function Shell({ children }) {
  return (
    <main className="flex min-h-screen flex-col bg-paper text-fg">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-6 sm:px-8">
        {children}
      </div>
    </main>
  )
}

export default function PublicFormPage() {
  const { id } = useParams()
  const [status, setStatus] = useState("loading")
  const [title, setTitle] = useState("")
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

      let parsed = data.questions
      try {
        if (typeof parsed === "string") parsed = JSON.parse(parsed)
      } catch {
        setStatus("not-found")
        return
      }

      if (!Array.isArray(parsed) || parsed.length === 0) {
        setStatus("not-found")
        return
      }

      setTitle(data.title || "Untitled form")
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
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-accent" />
          <p className="text-lg text-mut">Opening your form…</p>
        </div>
      </Shell>
    )
  }

  if (status === "not-found") {
    return (
      <Shell>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-strong">Cortiq Forms</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-fg sm:text-4xl">Form not found</h1>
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

  return (
    <main className="flex min-h-screen flex-col bg-paper text-fg">
      <div className="h-1.5 w-full bg-line">
        <div
          className="h-full bg-accent transition-[width] duration-200 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-6 sm:px-8">
        <div className="flex items-center justify-between gap-3 text-sm font-semibold text-mut">
          <span className="truncate font-display text-fg">{title}</span>
          <span className="shrink-0 rounded-full bg-accent-soft px-3 py-0.5 text-xs font-bold text-accent-strong">
            {phase === "form" ? `${step + 1} of ${questions.length}` : phase === "review" ? "Review" : "Done"}
          </span>
        </div>

        <div
          key={`${phase}-${step}`}
          className={`flex flex-1 flex-col justify-center py-8 ${
            direction === "back" ? "animate-step-back" : "animate-step-in"
          }`}
        >
          {phase === "form" && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-strong">
                  Question {step + 1}
                </p>
                <h1
                  lang={isHindi(question.text) ? "hi" : undefined}
                  className="mt-3 break-words font-display text-3xl font-extrabold leading-snug text-fg sm:text-4xl"
                >
                  {question.text || "Untitled question"}
                  {question.required && <span className="ml-2 text-accent">*</span>}
                </h1>
              </div>

              {question.type === "short" && (
                <div className="space-y-2">
                  <Input
                    value={value || ""}
                    onChange={(event) => setAnswer(question.id, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault()
                        handleNext()
                      }
                    }}
                    placeholder="Type your answer"
                    aria-label="Your answer"
                    className="min-h-16 text-xl"
                  />
                  <p className="hidden text-xs text-mut sm:block">Press Enter ↵ to continue</p>
                </div>
              )}

              {question.type === "paragraph" && (
                <textarea
                  value={value || ""}
                  onChange={(event) => setAnswer(question.id, event.target.value)}
                  rows={5}
                  placeholder="Type your answer"
                  aria-label="Your answer"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-4 text-xl text-fg placeholder:text-mut/70 transition-all duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 motion-reduce:transition-none"
                />
              )}

              {question.type === "multiple" && (
                <div className="space-y-3">
                  {optionList(question).map((option, optionIndex) => (
                    <button
                      key={optionIndex}
                      type="button"
                      onClick={() => selectAndAdvance(question, option)}
                      className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-lg font-semibold transition-all duration-200 motion-reduce:transition-none ${
                        value === option
                          ? "border-accent bg-accent-soft text-fg shadow-soft"
                          : "border-line bg-surface text-fg hover:border-accent"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          value === option ? "bg-accent text-white" : "bg-paper text-mut"
                        }`}
                      >
                        {optionIndex + 1}
                      </span>
                      <span lang={isHindi(option) ? "hi" : undefined} className="break-words">
                        {option}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {question.type === "checkboxes" && (
                <div className="space-y-3">
                  {optionList(question).map((option, optionIndex) => {
                    const selected = Array.isArray(value) && value.includes(option)
                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        onClick={() => toggleCheckbox(question, option)}
                        aria-pressed={selected}
                        className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-lg font-semibold transition-all duration-200 motion-reduce:transition-none ${
                          selected
                            ? "border-accent bg-accent-soft text-fg shadow-soft"
                            : "border-line bg-surface text-fg hover:border-accent"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                            selected ? "bg-accent text-white" : "bg-paper text-mut"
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
                        <span lang={isHindi(option) ? "hi" : undefined} className="break-words">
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
                  onChange={(event) => setAnswer(question.id, event.target.value)}
                  aria-label="Your answer"
                  className="min-h-16 w-full rounded-xl border border-line bg-surface px-4 py-4 text-xl text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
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
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => selectAndAdvance(question, rating)}
                      className={`flex min-h-16 items-center justify-center rounded-2xl border font-display text-xl font-extrabold transition-all duration-200 motion-reduce:transition-none ${
                        value === rating
                          ? "border-accent bg-accent text-white shadow-soft"
                          : "border-line bg-surface text-fg hover:border-accent"
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              )}

              {hint && (
                <p role="status" className="rounded-xl bg-accent-soft px-4 py-3 text-base font-medium text-accent-strong">
                  {hint}
                </p>
              )}
            </div>
          )}

          {phase === "review" && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-strong">Almost there</p>
                <h1 className="mt-3 font-display text-3xl font-extrabold text-fg sm:text-4xl">
                  Review your answers
                </h1>
                <p className="mt-2 text-base text-mut">Tap Edit to change anything before submitting.</p>
              </div>
              <div className="space-y-3">
                {questions.map((item, index) => (
                  <Card key={item.id}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-mut">
                          Question {index + 1}
                        </p>
                        <p
                          lang={isHindi(item.text) ? "hi" : undefined}
                          className="mt-1 break-words text-base font-semibold text-fg"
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
                        className="shrink-0 rounded-xl px-3 py-2 text-sm font-semibold text-accent-strong transition-all duration-200 hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
                      >
                        Edit
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              {submitState.status === "error" && (
                <div role="alert" className="rounded-xl bg-accent-soft px-4 py-4">
                  <p className="text-base font-semibold text-accent-strong">{submitState.error}</p>
                  <Button onClick={submit} className="mt-3">
                    Try again
                  </Button>
                </div>
              )}
            </div>
          )}

          {phase === "done" && (
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-accent bg-accent-soft text-accent-strong shadow-soft">
                <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-9" />
                </svg>
              </div>
              <h1 className="mt-6 font-display text-4xl font-extrabold text-fg">Thank you!</h1>
              <p className="mt-3 text-lg text-mut">Your response has been recorded.</p>
            </div>
          )}
        </div>

        {phase !== "done" && (
          <div className="flex items-center justify-between gap-3 pb-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={(phase === "form" && step === 0) || submitState.status === "submitting"}
              className={phase === "form" && step === 0 ? "invisible" : ""}
            >
              Back
            </Button>
            {phase === "form" && (
              <Button onClick={handleNext}>
                {step === questions.length - 1 ? "Review" : "Next"}
              </Button>
            )}
            {phase === "review" &&
              (submitState.status === "submitting" ? (
                <Button disabled aria-busy="true">
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                  Submitting…
                </Button>
              ) : (
                <Button variant="cta" onClick={submit}>Submit</Button>
              ))}
          </div>
        )}

        <p className="pb-2 text-center text-xs font-medium text-mut">
          Powered by <span className="font-display font-bold text-fg">Cortiq Forms</span>
        </p>
      </div>
    </main>
  )
}
