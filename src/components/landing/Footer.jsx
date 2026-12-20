import Link from "next/link"

import BrandMark from "../ui/BrandMark"
import LanguageToggle from "./LanguageToggle"

export default function Footer({ lang, copy }) {
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap py-12 sm:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-base font-bold text-ink">
              <BrandMark className="h-6 w-6" />
              <span>{copy.footer.brand}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mut">
              Forms that ask one question at a time. Made in India, for teams and creators.
            </p>
          </div>

          <nav aria-label="Product">
            <h4 className="text-sm font-semibold text-ink">{copy.footer.product}</h4>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link href="/create" className="inline-flex min-h-[44px] items-center text-mut hover:text-ink">
                  {copy.footer.start}
                </Link>
              </li>
              <li>
                <Link href="/forms" className="inline-flex min-h-[44px] items-center text-mut hover:text-ink">
                  {copy.footer.myForms}
                </Link>
              </li>
              <li>
                <a href="#how" className="inline-flex min-h-[44px] items-center text-mut hover:text-ink">
                  {copy.footer.why}
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h4 className="text-sm font-semibold text-ink">{copy.footer.language}</h4>
            <ul className="mt-3 space-y-1 text-sm">
              <LanguageToggle lang={lang} copy={copy} variant="footer" />
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">{copy.footer.legal}</h4>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link href="/privacy" className="inline-flex min-h-[44px] items-center text-mut hover:text-ink">
                  {copy.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-[44px] items-center text-mut hover:text-ink">
                  {copy.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-mut">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.location}</span>
        </div>
      </div>
    </footer>
  )
}
