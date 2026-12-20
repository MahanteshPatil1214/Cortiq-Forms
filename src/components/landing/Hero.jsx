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
      <div className="wrap">
        <div className="max-w-2xl text-left">
          <h1
            lang={textLang}
            className="font-display text-[40px] leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {copy.heading[0]} {copy.heading[1]}
          </h1>

          <p lang={textLang} className="mt-3 max-w-xl text-base leading-relaxed text-mut sm:text-lg">
            {lang === "hi"
              ? copy.sub
              : "Ask one question at a time, in the language people think in."}
          </p>

          <div className="mt-5" id="templates">
            <p className="text-sm font-medium text-mut">Try a template</p>
            <div
              className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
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

          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Link href="/create" className="btn w-full sm:w-auto">
              <span lang={textLang}>{copy.cta}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#how"
              className="inline-flex min-h-[44px] items-center text-base font-semibold text-ink underline underline-offset-4"
              lang={textLang}
            >
              {copy.nav}
            </a>
          </div>
        </div>

        <div className="mt-8 flex justify-center sm:mt-12">
          <PhoneDemo lang={lang} formId={formId} />
        </div>
      </div>
    </section>
  )
}
