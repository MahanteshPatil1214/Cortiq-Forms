import Link from "next/link"

import PhoneDemo from "./PhoneDemo"
import { FORM_IDS } from "../../lib/landing-copy.js"

function formHref(lang, formId) {
  const params = new URLSearchParams()
  if (lang !== "en") params.set("lang", lang)
  params.set("form", formId)
  return `/?${params.toString()}`
}

export default function Hero({ lang, copy, formId }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="bg-white pb-16 pt-12 sm:pt-16">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-mut">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Enterprise Form Platform</span>
          </div>

          <h1
            lang={textLang}
            className="mt-5 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
          >
            {copy.heading[0]} {copy.heading[1]}
          </h1>

          <p lang={textLang} className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-mut">
            {lang === "hi"
              ? copy.sub
              : "Build focused, one-question-at-a-time forms for teams and customers. Fast, compliant, and ready for India."}
          </p>

          <div className="mt-7" id="templates">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Try a live template
            </p>
            <div className="mt-2.5 flex flex-wrap justify-center gap-2" role="group" aria-label="Form type">
              {FORM_IDS.map((id, index) => {
                const active = formId === id
                return (
                  <Link
                    key={id}
                    href={formHref(lang, id)}
                    lang={textLang}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-mut hover:border-slate-300 hover:text-ink"
                    }`}
                  >
                    {copy.chips[index]}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/create" className="btn px-5 py-3 text-sm font-semibold">
              <span>{lang === "hi" ? copy.cta : "Build this form"}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a href="#how" className="btn-outline px-5 py-3 text-sm font-semibold" lang={textLang}>
              {copy.nav}
            </a>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <PhoneDemo lang={lang} formId={formId} />
        </div>
      </div>
    </section>
  )
}
