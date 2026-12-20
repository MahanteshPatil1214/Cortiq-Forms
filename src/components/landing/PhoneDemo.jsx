"use client"

import { useEffect, useRef, useState } from "react"

import { landingCopy } from "../../lib/landing-copy.js"

export default function PhoneDemo({ lang, formId }) {
  const copy = landingCopy(lang)
  const form = copy.forms.find((item) => item.id === formId) || copy.forms[0]
  const [step, setStep] = useState(0)
  const [hit, setHit] = useState(null)
  const timer = useRef(null)

  useEffect(() => {
    clearTimeout(timer.current)
    setStep(0)
    setHit(null)
  }, [formId, lang])

  useEffect(() => () => clearTimeout(timer.current), [])

  function choose(option) {
    setHit(option)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setStep((current) => Math.min(current + 1, form.questions.length))
      setHit(null)
    }, 220)
  }

  function playAgain() {
    clearTimeout(timer.current)
    setStep(0)
    setHit(null)
  }

  const total = form.questions.length
  const done = step >= total
  const question = done ? null : form.questions[step]
  const progress = done ? 100 : ((step + 1) / total) * 100

  return (
    <div
      className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
      aria-live="polite"
    >
      <div className="flex items-center justify-between border-b border-line bg-cream/60 px-6 py-3.5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-ink">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span lang={lang === "hi" ? "hi" : undefined}>{form.title}</span>
        </div>
        <span className="text-xs font-semibold text-muted">
          {done ? `${total} of ${total}` : `${step + 1} of ${total}`}
        </span>
      </div>

      <div className="h-1 w-full bg-line/60">
        <div
          className="h-full bg-accent transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-6 sm:p-8">
        {done ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-xl font-bold text-emerald-600">
              ✓
            </div>
            <h3 lang={lang === "hi" ? "hi" : undefined} className="mt-4 font-display text-2xl font-bold text-ink">
              {copy.done}
            </h3>
            <button
              type="button"
              lang={lang === "hi" ? "hi" : undefined}
              onClick={playAgain}
              className="mt-4 text-sm font-semibold text-accent hover:underline"
            >
              {copy.again}
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-bold text-accent">Question {step + 1}</p>
            <h3
              lang={lang === "hi" ? "hi" : undefined}
              className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl"
            >
              {question.prompt} <span className="text-rose-500">*</span>
            </h3>

            <div className="mt-5 space-y-2.5">
              {question.options.map((option) => {
                const selected = hit === option
                return (
                  <button
                    key={option}
                    type="button"
                    lang={lang === "hi" ? "hi" : undefined}
                    onClick={() => choose(option)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                      selected
                        ? "border-accent bg-accent-soft text-accent-strong"
                        : "border-line bg-white text-ink hover:border-slate-300 hover:bg-cream/60"
                    }`}
                  >
                    <span>{option}</span>
                    <span className="text-slate-400" aria-hidden="true">
                      ›
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
