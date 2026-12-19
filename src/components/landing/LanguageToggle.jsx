"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

const STORAGE_KEY = "cortiq-landing-lang"

function targetHref(next, form) {
  if (next === "en" && !form) return "/"

  const params = new URLSearchParams()
  if (next !== "en") params.set("lang", next)
  if (form) params.set("form", form)
  return `/?${params.toString()}`
}

export default function LanguageToggle({ lang, copy, variant = "header" }) {
  const router = useRouter()

  useEffect(() => {
    document.documentElement.lang = lang

    if (variant !== "header") return

    const search = new URLSearchParams(window.location.search)
    if (search.has("lang")) return

    const saved = window.localStorage.getItem(STORAGE_KEY)
    if ((saved === "en" || saved === "hi") && saved !== lang) {
      router.replace(targetHref(saved, search.get("form")))
    }
  }, [lang, router, variant])

  function choose(next) {
    const search = new URLSearchParams(window.location.search)
    window.localStorage.setItem(STORAGE_KEY, next)
    router.replace(targetHref(next, search.get("form")))
  }

  if (variant === "footer") {
    return (
      <>
        <li>
          <button
            type="button"
            className="footer-button"
            aria-current={lang === "en" ? "true" : undefined}
            onClick={() => choose("en")}
          >
            {copy.footer.english}
          </button>
        </li>
        <li>
          <button
            type="button"
            className="footer-button"
            lang="hi"
            aria-current={lang === "hi" ? "true" : undefined}
            onClick={() => choose("hi")}
          >
            {copy.footer.hindi}
          </button>
        </li>
      </>
    )
  }

  const next = lang === "en" ? "hi" : "en"
  const label = next === "hi" ? copy.footer.hindi : copy.footer.english

  return (
    <button
      type="button"
      className="lang-toggle"
      lang={next === "hi" ? "hi" : undefined}
      aria-label={lang === "en" ? "Switch language" : "भाषा बदलें"}
      onClick={() => choose(next)}
    >
      {label}
    </button>
  )
}
