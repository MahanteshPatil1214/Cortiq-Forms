import Link from "next/link"

import BrandMark from "../ui/BrandMark"
import UserMenu from "../ui/UserMenu"
import LanguageToggle from "./LanguageToggle"

export default function Header({ lang, copy }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
          <BrandMark />
          <span>Cortiq Forms</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          <a
            href="#how"
            className="text-sm font-medium text-mut transition-colors hover:text-ink"
            lang={lang === "hi" ? "hi" : undefined}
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

        <div className="flex items-center gap-3">
          <LanguageToggle lang={lang} copy={copy} />
          <UserMenu lang={lang} />
          <Link href="/create" className="btn px-4 py-2 text-sm">
            {copy.top}
          </Link>
        </div>
      </div>
    </header>
  )
}
