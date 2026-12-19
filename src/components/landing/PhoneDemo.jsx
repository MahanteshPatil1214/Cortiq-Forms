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
    }, 250)
  }

  function playAgain() {
    clearTimeout(timer.current)
    setStep(0)
    setHit(null)
  }

  const done = step >= form.questions.length
  const question = done ? null : form.questions[step]

  return (
    <div className="phone" aria-live="polite">
      <div className="phone-top">
        <p lang={lang === "hi" ? "hi" : undefined}>{form.title}</p>
      </div>

      <div className="progress">
        {form.questions.map((_, index) => (
          <i
            key={index}
            className={done || index <= Math.min(step, 1) ? "on" : ""}
          />
        ))}
      </div>

      <div className="question">
        {done ? (
          <div className="done">
            <div className="tick" aria-hidden="true">
              ✓
            </div>
            <h3 lang={lang === "hi" ? "hi" : undefined}>{copy.done}</h3>
            <button
              type="button"
              lang={lang === "hi" ? "hi" : undefined}
              onClick={playAgain}
            >
              {copy.again}
            </button>
          </div>
        ) : (
          <>
            <h3 lang={lang === "hi" ? "hi" : undefined}>{question.prompt}</h3>
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                lang={lang === "hi" ? "hi" : undefined}
                className={`option${hit === option ? " hit" : ""}`}
                onClick={() => choose(option)}
              >
                {option}
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
