"use client"

import { useEffect, useRef, useState } from "react"

import Input from "../ui/Input"

const DEMO = {
  en: {
    label: "Sample form",
    questions: [
      { prompt: "What's your name?", kind: "text", placeholder: "Your name" },
      { prompt: "How did you find us?", kind: "choice", options: ["WhatsApp", "A friend", "Search"] },
      { prompt: "One word for this form?", kind: "choice", options: ["Quick", "Clear", "Nice"] },
    ],
    thanks: "Thank you!",
    note: "That's it. Your answers are in.",
    again: "Try again",
    next: "Next",
  },
  hi: {
    label: "नमूना फ़ॉर्म",
    questions: [
      { prompt: "आपका नाम क्या है?", kind: "text", placeholder: "आपका नाम" },
      { prompt: "आप हमें कैसे मिले?", kind: "choice", options: ["व्हाट्सऐप", "दोस्त", "खोज"] },
      { prompt: "एक शब्द में क्या कहेंगे?", kind: "choice", options: ["तेज़", "साफ़", "अच्छा"] },
    ],
    thanks: "धन्यवाद!",
    note: "बस इतना। आपके जवाब मिल गए।",
    again: "फिर आज़माएँ",
    next: "आगे",
  },
}

export default function PhoneDemo({ lang }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)
  const timer = useRef(null)
  const copy = DEMO[lang] || DEMO.en
  const question = copy.questions[step]

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    clearTimeout(timer.current)
    setStep(0)
    setAnswers({})
    setDone(false)
  }, [lang])

  function next() {
    clearTimeout(timer.current)
    if (step < copy.questions.length - 1) setStep(step + 1)
    else setDone(true)
  }

  function answer(value) {
    setAnswers((current) => ({ ...current, [step]: value }))
    clearTimeout(timer.current)
    timer.current = setTimeout(next, 250)
  }

  function restart() {
    clearTimeout(timer.current)
    setStep(0)
    setAnswers({})
    setDone(false)
  }

  const progress = done ? 100 : ((step + 1) / copy.questions.length) * 100

  return (
    <div className="phone-float mx-auto w-[360px] max-w-[88vw]">
      <div className="phone-shadow rounded-[2.5rem] border-[10px] border-ink bg-surface p-2">
        <div className="flex h-5 items-center justify-center rounded-t-3xl bg-ink">
          <span className="h-1.5 w-10 rounded-full bg-surface/30" />
        </div>

        <div className="bg-accent px-5 py-4 text-white">
          <p className="font-display text-xl font-semibold leading-none">Cortiq</p>
          <p lang={lang === "hi" ? "hi" : undefined} className="mt-2 text-xs text-white/80">
            {copy.label}
          </p>
        </div>

        <div className="min-h-[480px] bg-cream px-5 py-6">
          <div className="h-1 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-200 motion-reduce:transition-none"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <p className="mt-2 text-center text-xs font-semibold text-muted">
            {done ? copy.thanks : `${step + 1} of ${copy.questions.length}`}
          </p>

          <div key={done ? "done" : step} className="animate-step-in flex min-h-[340px] flex-col justify-center">
            {done ? (
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5 9-9" />
                  </svg>
                </div>
                <p lang={lang === "hi" ? "hi" : undefined} className="mt-4 font-display text-3xl font-semibold text-ink">
                  {copy.thanks}
                </p>
                <p lang={lang === "hi" ? "hi" : undefined} className="mt-2 text-sm text-muted">
                  {copy.note}
                </p>
                <button
                  type="button"
                  onClick={restart}
                  lang={lang === "hi" ? "hi" : undefined}
                  className="mt-6 min-h-12 rounded-2xl border border-line bg-surface px-4 text-sm font-semibold text-ink transition-all duration-200 hover:border-accent motion-reduce:transition-none"
                >
                  {copy.again}
                </button>
              </div>
            ) : (
              <>
                <p
                  lang={lang === "hi" ? "hi" : undefined}
                  className={`text-3xl font-semibold leading-snug text-ink ${lang === "hi" ? "font-display-hi" : "font-display"}`}
                >
                  {question.prompt}
                </p>

                {question.kind === "text" && (
                  <Input
                    value={answers[step] || ""}
                    onChange={(event) => setAnswers((current) => ({ ...current, [step]: event.target.value }))}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault()
                        next()
                      }
                    }}
                    placeholder={question.placeholder}
                    className="mt-6"
                  />
                )}

                {question.kind === "choice" && (
                  <div className="mt-6 space-y-2">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => answer(option)}
                        lang={lang === "hi" ? "hi" : undefined}
                        className={`flex min-h-12 w-full items-center rounded-2xl border px-4 text-left text-sm font-semibold transition-all duration-200 motion-reduce:transition-none ${
                          answers[step] === option
                            ? "border-accent bg-accent-soft text-ink"
                            : "border-line bg-surface text-ink hover:border-accent"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {question.kind === "text" && (
                  <button
                    type="button"
                    onClick={next}
                    className="mt-6 min-h-12 self-end rounded-2xl bg-accent px-5 text-sm font-semibold text-white transition-all duration-200 hover:bg-accent-strong motion-reduce:transition-none"
                  >
                    {copy.next}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
