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
            className={`text-sm transition-colors hover:text-ink ${
              lang === "en" ? "font-semibold text-accent" : "text-mut"
            }`}
            aria-current={lang === "en" ? "true" : undefined}
            onClick={() => choose("en")}
          >
            {copy.footer.english}
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`text-sm transition-colors hover:text-ink ${
              lang === "hi" ? "font-semibold text-accent" : "text-mut"
            }`}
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

  return (
    <div
      className="inline-flex items-center rounded-full border border-line bg-cream p-0.5 text-xs font-semibold"
      role="group"
      aria-label={lang === "en" ? "Switch language" : "भाषा बदलें"}
    >
      <button
        type="button"
        onClick={() => choose("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === "en" ? "bg-white text-ink shadow-sm" : "text-mut hover:text-ink"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        lang="hi"
        onClick={() => choose("hi")}
        aria-pressed={lang === "hi"}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === "hi" ? "bg-white text-ink shadow-sm" : "text-mut hover:text-ink"
        }`}
      >
        हिन्दी
      </button>
    </div>
  )
}
