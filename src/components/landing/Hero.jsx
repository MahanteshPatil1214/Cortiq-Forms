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
    <section className="bg-white pb-12 pt-8 sm:pb-16 sm:pt-14">
      <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(480px,520px)] lg:items-start lg:gap-12">
        <div className="text-left">
          <h1
            lang={textLang}
            className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[1.05] tracking-[-0.01em] text-ink [text-wrap:balance]"
          >
            {copy.heading[0]} {copy.heading[1]}
          </h1>

          <p lang={textLang} className="mt-4 max-w-xl text-base leading-relaxed text-mut sm:text-lg">
            {lang === "hi"
              ? copy.sub
              : "Ask one question at a time, in the language people think in."}
          </p>

          <div className="mt-6" id="templates">
            <p className="text-sm font-medium text-mut">Try a template</p>
            <div
              className="mt-2.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
              role="group"
              aria-label="Form type"
            >
              {FORM_IDS.map((id, index) => {
                const active = formId === id
                return (
                  <Link
                    key={id}
                    href={formHref(lang, id)}
                    lang={textLang}
                    aria-pressed={active}
                    className={`flex min-h-[44px] items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-ink hover:border-ink"
                    }`}
                  >
                    {copy.chips[index]}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="mt-6">
            <Link href="/create" className="btn w-full sm:w-auto">
              <span lang={textLang}>{copy.cta}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="w-full lg:min-w-[480px]">
          <PhoneDemo lang={lang} formId={formId} />
        </div>
      </div>
    </section>
  )
}
