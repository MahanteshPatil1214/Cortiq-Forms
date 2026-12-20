"use client"

import { useState } from "react"
import Link from "next/link"

import BrandMark from "../ui/BrandMark"
import UserMenu from "../ui/UserMenu"
import LanguageToggle from "./LanguageToggle"

export default function Header({ lang, copy }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-2">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight text-ink sm:text-lg"
        >
          <BrandMark className="h-6 w-6 sm:h-7 sm:w-7" />
          <span>Cortiq Forms</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <a
            href="#how"
            className="text-sm font-medium text-mut transition-colors hover:text-ink"
            lang={textLang}
          >
            {copy.nav}
          </a>
          <Link href="/forms" className="text-sm font-medium text-mut transition-colors hover:text-ink">
            {copy.footer.myForms}
          </Link>
          <a href="#templates" className="text-sm font-medium text-mut transition-colors hover:text-ink">
            Templates
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <LanguageToggle lang={lang} copy={copy} />
          <div className="hidden md:block">
            <UserMenu lang={lang} />
          </div>
          <Link
            href="/create"
            className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-black sm:min-h-[44px] sm:px-4"
          >
            <span className="sm:hidden">Create</span>
            <span className="hidden sm:inline" lang={textLang}>
              {copy.top}
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-white text-ink md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            <a
              href="#how"
              onClick={() => setMenuOpen(false)}
              lang={textLang}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink hover:bg-cream"
            >
              {copy.nav}
            </a>
            <Link
              href="/forms"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink hover:bg-cream"
            >
              {copy.footer.myForms}
            </Link>
            <a
              href="#templates"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink hover:bg-cream"
            >
              Templates
            </a>
            <div className="mt-1 border-t border-line pt-3">
              <UserMenu lang={lang} />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
