"use client"

import { useEffect, useRef, useState } from "react"

import { landingCopy } from "../../lib/landing-copy.js"

const KEYS = ["A", "B", "C"]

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
    }, 250)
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
      className="w-full overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
      aria-live="polite"
    >
      <div className="flex items-center justify-between border-b border-line bg-cream px-5 py-3">
        <span lang={lang === "hi" ? "hi" : undefined} className="text-sm font-semibold text-ink">
          {form.title}
        </span>
        <span className="text-sm font-medium text-mut">
          {done ? `${total} of ${total}` : `${step + 1} of ${total}`}
        </span>
      </div>

      <div className="h-1 w-full bg-accent-soft">
        <div
          className="h-full bg-ink transition-[width] duration-200 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-5 sm:p-7">
        {done ? (
          <div className="py-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink text-lg font-bold text-white">
              ✓
            </div>
            <h3 lang={lang === "hi" ? "hi" : undefined} className="mt-4 font-display text-2xl text-ink">
              {copy.done}
            </h3>
            <button
              type="button"
              lang={lang === "hi" ? "hi" : undefined}
              onClick={playAgain}
              className="mt-3 min-h-[44px] px-4 text-sm font-semibold text-ink underline underline-offset-4"
            >
              {copy.again}
            </button>
          </div>
        ) : (
          <div>
            <h3
              lang={lang === "hi" ? "hi" : undefined}
              className="font-display text-2xl leading-[1.25] text-ink sm:text-[28px]"
            >
              {question.prompt}
            </h3>

            <div className="mt-5 space-y-2.5">
              {question.options.map((option, index) => {
                const selected = hit === option
                const keyBadge = KEYS[index] || String(index + 1)
                return (
                  <button
                    key={option}
                    type="button"
                    lang={lang === "hi" ? "hi" : undefined}
                    onClick={() => choose(option)}
                    aria-pressed={selected}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-base font-medium transition-colors motion-reduce:transition-none ${
                      selected
                        ? "border-2 border-ink bg-ink text-white"
                        : "border-line bg-white text-ink"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                        selected
                          ? "border-white bg-white text-ink"
                          : "border-line bg-cream text-ink"
                      }`}
                    >
                      {keyBadge}
                    </span>
                    <span>{option}</span>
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
