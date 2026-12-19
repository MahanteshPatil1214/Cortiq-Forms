"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

import PhoneDemo from "../components/landing/PhoneDemo"
import Reveal from "../components/landing/Reveal"
import { heroCopy, langForText, marqueeItems } from "../lib/landingCopy.mjs"

const WALL = [
  "Full name",
  "Email address",
  "Confirm email address",
  "Phone number",
  "City",
  "Pin code",
  "Date of birth",
  "Gender",
  "Occupation",
  "Annual income",
  "Preferred language",
  "How did you hear about us",
  "Consent for calls",
  "Confirm you read the terms",
  "Submit feedback",
  "One more thing",
]

const STICKY = [
  { label: "Your name", answer: "One box. Type and move on." },
  { label: "How did you find us?", answer: "One tap. No hunting." },
  { label: "How was it?", answer: "A rating that takes a second." },
]

const PROMISES = [
  {
    number: "01",
    title: "One-tap WhatsApp sharing",
    detail: "Send the form where people already talk. No app, no login.",
    visual: "chat",
  },
  {
    number: "02",
    title: "Hindi and regional languages",
    detail: "Ask in the language people use at home. हिन्दी, தமிழ், বাংলा and more.",
    visual: "words",
  },
  {
    number: "03",
    title: "Light enough for low-end phones",
    detail: "Small pages. Fast loads. Works on a shared phone with patchy data.",
    visual: "weight",
  },
  {
    number: "04",
    title: "Your data stored in India",
    detail: "Forms and answers live in Mumbai. Nothing wanders.",
    visual: "map",
  },
]

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="arrow h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  )
}

function Underline() {
  return (
    <svg
      viewBox="0 0 320 24"
      preserveAspectRatio="none"
      className="absolute -bottom-1 -left-[2%] h-6 w-[104%] overflow-visible text-accent"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="underline-draw"
        d="M5 15 C 58 5, 112 21, 172 11 C 226 2, 274 19, 315 10"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Header({ lang, setLang }) {
  return (
    <header className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-8">
      <Link href="/" className="font-display text-2xl font-semibold tracking-tight text-ink">
        Cortiq<span className="text-accent">.</span>
      </Link>

      <div className="order-3 flex w-full items-center justify-between gap-4 border-t border-line pt-4 md:order-none md:w-auto md:border-0 md:pt-0">
        <nav className="flex items-center gap-6">
          <a href="#how" className="text-sm font-semibold text-muted hover:text-ink">
            How it works
          </a>
          <a href="#why" className="text-sm font-semibold text-muted hover:text-ink">
            Why Cortiq
          </a>
        </nav>

        <div className="flex items-center gap-2 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            className={`border-b-2 px-1 ${lang === "en" ? "border-accent text-ink" : "border-transparent text-muted"}`}
          >
            English
          </button>
          <span className="text-line">/</span>
          <button
            type="button"
            onClick={() => setLang("hi")}
            aria-pressed={lang === "hi"}
            lang="hi"
            className={`border-b-2 px-1 ${lang === "hi" ? "border-accent text-ink" : "border-transparent text-muted"}`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      <Link
        href="/create"
        className="press inline-flex min-h-12 items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-strong"
      >
        Create a form
        <Arrow />
      </Link>
    </header>
  )
}

function Hero({ lang }) {
  const copy = heroCopy(lang)

  return (
    <section className="mx-auto grid max-w-[1200px] gap-16 px-4 pb-24 pt-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-24">
      <div className="lg:col-span-7 lg:pr-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Forms, without the formality</p>
        </Reveal>

        <Reveal delay={80}>
          <h1
            key={lang}
            lang={lang === "hi" ? "hi" : undefined}
            className={`lang-in mt-4 font-semibold tracking-[-0.05em] text-ink ${lang === "hi" ? "font-display-hi" : "font-display"} text-[clamp(3rem,7vw,6.5rem)] leading-[0.9]`}
          >
            {copy.lead}
            <span className="relative inline-block whitespace-nowrap italic">
              {copy.emphasis}
              <Underline />
            </span>
            {copy.tail}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p lang={lang === "hi" ? "hi" : undefined} className="mt-8 max-w-xl text-lg text-muted sm:text-xl">
            {copy.sub}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/create"
              className="press inline-flex min-h-12 items-center gap-2 rounded-2xl bg-accent px-6 py-3 text-base font-semibold text-white hover:bg-accent-strong"
            >
              Create a form
              <Arrow />
            </Link>
            <a href="#how" className="text-sm font-semibold text-ink underline decoration-line underline-offset-8">
              See how it works
            </a>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <p lang={lang === "hi" ? "hi" : undefined} className="mt-16 text-xs font-bold uppercase tracking-[0.2em] text-muted">
            {copy.hint}
          </p>
        </Reveal>
      </div>

      <div className="relative z-20 lg:col-span-5 lg:-mb-20 lg:pt-8">
        <Reveal delay={160}>
          <div className="relative rotate-[4deg]">
            <PhoneDemo lang={lang} />
            <span
              className="chip-drift absolute -left-10 top-24 hidden rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-soft sm:block"
              style={{ animationDelay: "0ms" }}
            >
              Rahul from Pune: Yes
            </span>
            <span
              lang="hi"
              className="chip-drift absolute -right-8 top-52 hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-soft sm:block"
              style={{ animationDelay: "900ms" }}
            >
              हाँ
            </span>
            <span
              className="chip-drift absolute -left-8 bottom-16 hidden rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-soft sm:block"
              style={{ animationDelay: "1800ms" }}
            >
              5 stars
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  const items = marqueeItems()

  return (
    <section className="marquee bg-accent py-4">
      <div className="flex overflow-hidden">
        <div className="marquee-track flex items-center">
          {[0, 1].map((group) => (
            <div key={group} aria-hidden={group === 1 ? "true" : undefined} className="flex shrink-0 items-center">
              {items.map((item, index) => (
                <span key={`${group}-${index}`} className="flex shrink-0 items-center gap-8 whitespace-nowrap pl-8">
                  <span lang={langForText(item)} className="text-xl italic text-ink">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const SIGNATURE_WORDS = [
  { text: "हिन्दी", lang: "hi" },
  { text: "தமிழ்", lang: "ta" },
  { text: "বাংলা", lang: "bn" },
]

function Signature() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    let frame = 0

    function update() {
      frame = 0
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const rect = node.getBoundingClientRect()
      const scrollable = Math.max(rect.height - window.innerHeight, 1)
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1)
      setActive(Math.min(SIGNATURE_WORDS.length - 1, Math.floor(progress * SIGNATURE_WORDS.length)))
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    update()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const word = SIGNATURE_WORDS[active]

  return (
    <section ref={sectionRef} className="flex min-h-[160vh] items-center bg-cream">
      <div className="w-full px-4 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">Say it their way</p>
        <p className="mt-8 font-display text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[1] tracking-[-0.04em] text-ink">
          Ask in{" "}
          <span key={word.lang} lang={word.lang} className="inline-block animate-step-in">
            {word.text}
          </span>
          .
        </p>
      </div>
    </section>
  )
}

function Comparison() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    let frame = 0

    function update() {
      frame = 0
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const rect = node.getBoundingClientRect()
      const scrollable = Math.max(rect.height - window.innerHeight, 1)
      setProgress(Math.min(Math.max(-rect.top / scrollable, 0), 1))
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    update()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const active = Math.min(STICKY.length - 1, Math.floor(progress * STICKY.length))
  const questionNo = Math.min(31, 14 + Math.floor(progress * 17))

  return (
    <section id="how" ref={sectionRef} className="bg-ink py-24 text-cream">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-4" style={{ opacity: Math.max(0.18, 1 - progress * 0.85) }}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">The long form</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">A wall of questions</h2>
            <p className="text-xs font-semibold text-cream/60">Question {questionNo} of 31</p>

            <div className="thin-scroll -ml-4 max-h-[720px] space-y-1 overflow-y-auto pl-4 pr-2 sm:-ml-8 sm:pl-8">
              {WALL.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-2 rounded-lg border border-cream/15 bg-cream/5 px-2 py-2"
                >
                  <span className="text-[10px] font-semibold text-cream/60">
                    {index + 14}. {item}
                    <span className="ml-1 text-accent">*</span>
                  </span>
                  <span className="h-6 w-12 shrink-0 rounded border border-cream/15 bg-ink" />
                </div>
              ))}
            </div>
          </div>

          <div className="self-start lg:sticky lg:top-16">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">The Cortiq way</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">One at a time</h2>

            <div className="mt-8">
              <div className="h-1 w-full overflow-hidden rounded-full bg-cream/15">
                <div
                  className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-200 motion-reduce:transition-none"
                  style={{ transform: `scaleX(${(active + 1) / STICKY.length})` }}
                />
              </div>
              <p className="mt-4 text-xs font-semibold text-cream/60">
                {active + 1} of {STICKY.length}
              </p>
              <div key={active} className="animate-step-in mt-8">
                <p className="font-display text-3xl font-semibold leading-snug sm:text-5xl">{STICKY[active].label}</p>
                <p className="mt-4 text-cream/70">{STICKY[active].answer}</p>
                <div className="mt-8 h-14 rounded-2xl border border-cream/20" />
              </div>
            </div>

            <p className="mt-8 font-display text-2xl italic sm:text-3xl">Nobody finishes a wall of questions.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function PromiseVisual({ type }) {
  if (type === "chat") {
    return (
      <div className="flex flex-col gap-2">
        <span className="self-end rounded-2xl bg-accent px-3 py-2 text-xs font-semibold text-white">Form link</span>
        <span className="self-start rounded-2xl border border-line px-3 py-2 text-xs text-ink">Got it</span>
      </div>
    )
  }

  if (type === "words") {
    return (
      <p className="text-right text-lg font-semibold text-ink">
        <span lang="hi">हिन्दी</span> <span lang="ta">தமிழ்</span> <span lang="bn">বাংলা</span>
      </p>
    )
  }

  if (type === "weight") {
    return (
      <div className="w-full">
        <div className="h-2 rounded-full bg-line">
          <div className="h-full w-[12%] rounded-full bg-accent" />
        </div>
        <p className="mt-2 text-right text-xs font-bold text-ink">under 100 KB</p>
      </div>
    )
  }

  return (
    <div className="relative h-16 w-full">
      <svg viewBox="0 0 200 90" className="h-full w-full text-ink/20" fill="none" aria-hidden="true">
        <path d="M100 8 L160 28 L152 72 L104 84 L52 66 L44 26 Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="absolute left-[68%] top-[48%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      <span className="absolute left-[68%] top-[48%] mt-4 -translate-x-1/2 text-[10px] font-bold text-ink">Mumbai</span>
    </div>
  )
}

function Promises() {
  return (
    <section id="why" className="bg-cream py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Built for how India fills forms</p>
        </Reveal>

        <div className="mt-8">
          {PROMISES.map((promise, index) => (
            <Reveal key={promise.number} delay={index * 80}>
              <div className="group grid gap-4 border-t border-line py-8 sm:grid-cols-[80px_1fr_200px] sm:gap-8">
                <span className="font-display text-4xl font-semibold text-ink group-hover:text-accent motion-reduce:transition-none">
                  {promise.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{promise.title}</h3>
                  <p className="mt-2 max-w-2xl text-muted">
                    {promise.detail.split(" ").map((part, partIndex) => {
                      const lang = langForText(part)
                      return lang === "en" ? (
                        <span key={partIndex}>{part} </span>
                      ) : (
                        <span key={partIndex} lang={lang}>
                          {part}{" "}
                        </span>
                      )
                    })}
                  </p>
                </div>
                <div className="transition-transform duration-300 ease-out group-hover:translate-x-2 motion-reduce:transition-none">
                  <PromiseVisual type={promise.visual} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <>
      <section className="bg-accent py-24 text-ink">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em]">Start small</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,8vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
              Ask better. <span className="italic">Hear more.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg text-ink/70">Start with one question. The rest can wait.</p>
            <Link
              href="/create"
              className="press mt-8 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-ink px-6 py-3 text-base font-semibold text-cream hover:bg-ink/90"
            >
              Create a form
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line bg-cream pt-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <nav className="flex flex-wrap gap-8 text-sm font-semibold text-muted">
            <a href="#how" className="hover:text-ink">
              How it works
            </a>
            <a href="#why" className="hover:text-ink">
              Why Cortiq
            </a>
            <Link href="/create" className="hover:text-ink">
              Create a form
            </Link>
            <Link href="/forms" className="hover:text-ink">
              My forms
            </Link>
          </nav>
        </div>

        <div className="mt-12 h-[18vw] min-h-[80px] overflow-hidden">
          <div className="outline-word -mb-[6.3vw] whitespace-nowrap px-4 font-display text-[24vw] leading-[0.75] tracking-[-0.06em]">
            Cortiq
          </div>
        </div>
      </footer>
    </>
  )
}

export default function LandingPage() {
  const [lang, setLang] = useState("en")

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en"
  }, [lang])

  return (
    <main className="paper-grain min-h-screen bg-cream">
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Marquee />
      <Signature />
      <Comparison />
      <Promises />
      <Closing />
    </main>
  )
}
