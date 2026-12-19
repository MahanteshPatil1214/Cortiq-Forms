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
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1 lang={textLang}>
            {copy.heading[0]}
            <br />
            {copy.heading[1]}
          </h1>

          <p className="hero-sub" lang={textLang}>
            {copy.sub}
          </p>

          <div className="chips" role="group" aria-label="Form type">
            {FORM_IDS.map((id, index) => (
              <Link
                key={id}
                href={formHref(lang, id)}
                className="chip"
                lang={textLang}
                aria-pressed={formId === id}
              >
                {copy.chips[index]}
              </Link>
            ))}
          </div>

          <Link href="/create" className="btn">
            {copy.cta}
          </Link>
        </div>

        <PhoneDemo lang={lang} formId={formId} />
      </div>
    </section>
  )
}
