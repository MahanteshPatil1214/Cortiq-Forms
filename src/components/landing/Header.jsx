import Link from "next/link"

import LanguageToggle from "./LanguageToggle"

export default function Header({ lang, copy }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="logo">
          Cortiq Forms
        </Link>

        <nav className="header-nav">
          <a href="#how" className="header-link" lang={lang === "hi" ? "hi" : undefined}>
            {copy.nav}
          </a>
        </nav>

        <LanguageToggle lang={lang} copy={copy} />

        <Link href="/create" className="btn btn-header">
          {copy.top}
        </Link>
      </div>
    </header>
  )
}
