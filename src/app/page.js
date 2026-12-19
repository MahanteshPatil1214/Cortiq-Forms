"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

import PhoneDemo from "../components/landing/PhoneDemo"
import Reveal from "../components/landing/Reveal"
import { heroCopy, marqueeItems } from "../lib/landingCopy.mjs"

const WALL = [
  "What is your full name?",
  "Enter your email again to confirm",
  "Which city do you live in?",
  "Which product do you use most?",
  "How often do you use it?",
  "Rate your experience from 1 to 5",
  "What did you like most?",
  "What could be better?",
  "Would you recommend us to a friend?",
  "Any other comments for our team?",
  "Please confirm you have read the terms",
  "Submit your feedback",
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
  },
  {
    number: "02",
    title: "Hindi and regional languages",
    detail: "Ask in the language people use at home. हिन्दी, தமிழ், বাংলा and more.",
  },
  {
    number: "03",
    title: "Light enough for low-end phones",
    detail: "Small pages. Fast loads. Works on a shared phone with patchy data.",
  },
  {
    number: "04",
    title: "Your data stored in India",
    detail: "Forms and answers live in Mumbai. Nothing wanders.",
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
      className="absolute -bottom-2 -left-[2%] h-5 w-[104%] overflow-visible text-accent"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="underline-draw"
        d="M4 16 C 62 6, 118 22, 176 10 C 228 0, 276 20, 316 12"
        stroke="currentColor"
        strokeWidth="1.5"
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
            className={`lang-in mt-4 font-semibold tracking-[-0.05em] text-ink ${lang === "hi" ? "font-display-hi" : "font-display"} text-[clamp(3rem,8vw,8rem)] leading-[0.88]`}
          >
            {copy.lead}
            <span className="relative inline-block italic">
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

      <div className="lg:col-span-5 lg:pt-8">
        <Reveal delay={160}>
          <PhoneDemo lang={lang} />
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  const items = marqueeItems()

  return (
    <section className="marquee border-y border-line py-4">
      <div className="flex overflow-hidden">
        <div className="marquee-track flex items-center">
          {[0, 1].map((group) => (
            <div key={group} aria-hidden={group === 1 ? "true" : undefined} className="flex shrink-0 items-center">
              {items.map((item, index) => (
                <span key={`${group}-${index}`} className="flex shrink-0 items-center gap-8 whitespace-nowrap pl-8">
                  <span lang={/[\u0900-\u097F]/.test(item) ? "hi" : undefined} className="font-display text-xl italic text-ink">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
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

  return (
    <section id="how" ref={sectionRef} className="mx-auto max-w-[1200px] px-4 py-24 sm:px-8">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="space-y-4" style={{ opacity: Math.max(0.2, 1 - progress * 0.8) }}>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">The long form</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">A wall of questions</h2>
          <div className="space-y-4 pt-8">
            {WALL.map((item, index) => (
              <div key={item} className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-muted">
                  {index + 1}. {item}
                </p>
                <div className="mt-4 h-10 rounded-xl bg-cream" />
              </div>
            ))}
          </div>
        </div>

        <div className="self-start lg:sticky lg:top-16">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">The Cortiq way</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">One at a time</h2>

          <div className="mt-8 min-h-[360px] rounded-3xl border border-line bg-surface p-8 shadow-soft">
            <div className="h-1 w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-200 motion-reduce:transition-none"
                style={{ transform: `scaleX(${(active + 1) / STICKY.length})` }}
              />
            </div>
            <p className="mt-4 text-xs font-semibold text-muted">
              {active + 1} of {STICKY.length}
            </p>
            <div key={active} className="animate-step-in mt-8">
              <p className="font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl">{STICKY[active].label}</p>
              <p className="mt-4 text-muted">{STICKY[active].answer}</p>
              <div className="mt-8 h-12 rounded-2xl border border-line bg-cream" />
            </div>
          </div>

          <p className="mt-8 font-display text-2xl italic text-ink sm:text-3xl">Nobody finishes a wall of questions.</p>
        </div>
      </div>
    </section>
  )
}

function Promises() {
  return (
    <section id="why" className="mx-auto max-w-[1200px] px-4 py-24 sm:px-8">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Built for how India fills forms</p>
      </Reveal>

      <div className="mt-8 border-t border-line">
        {PROMISES.map((promise, index) => (
          <Reveal key={promise.number} delay={index * 80}>
            <div className="group grid gap-4 py-8 sm:grid-cols-[96px_1fr] sm:gap-8">
              <span className="font-display text-4xl font-semibold text-accent">{promise.number}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{promise.title}</h3>
                <p lang={/[\u0900-\u097F]/.test(promise.detail) ? "hi" : undefined} className="mt-2 max-w-2xl text-muted">
                  {promise.detail}
                </p>
                <span className="mt-4 block h-px w-full origin-left scale-x-[0.2] bg-line transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Closing() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 py-24 sm:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Start small</p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,7vw,7rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-ink">
            Ask better. <span className="italic">Hear more.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted">Start with one question. The rest can wait.</p>
          <Link
            href="/create"
            className="press mt-8 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-accent px-6 py-3 text-base font-semibold text-white hover:bg-accent-strong"
          >
            Create a form
            <Arrow />
          </Link>
        </Reveal>
      </section>

      <footer className="border-t border-line pt-12">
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
          <div className="outline-word -mb-[9vw] whitespace-nowrap px-4 font-display text-[24vw] leading-[0.75] tracking-[-0.06em]">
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
      <Comparison />
      <Promises />
      <Closing />
    </main>
  )
}
