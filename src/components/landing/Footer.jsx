import Link from "next/link"

import LanguageToggle from "./LanguageToggle"

export default function Footer({ lang, copy }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cols">
          <div className="footer-brand">
            <span className="logo">{copy.footer.brand}</span>
            <p>{copy.footer.brandLine}</p>
          </div>

          <nav aria-label="Product">
            <h4>{copy.footer.product}</h4>
            <ul>
              <li>
                <Link href="/create">{copy.footer.start}</Link>
              </li>
              <li>
                <Link href="/forms">{copy.footer.myForms}</Link>
              </li>
              <li>
                <a href="#how">{copy.footer.why}</a>
              </li>
            </ul>
          </nav>

          <div>
            <h4>{copy.footer.language}</h4>
            <ul>
              <LanguageToggle lang={lang} copy={copy} variant="footer" />
            </ul>
            <h4>{copy.footer.legal}</h4>
            <ul>
              <li>
                <Link href="/privacy">{copy.footer.privacy}</Link>
              </li>
              <li>
                <Link href="/terms">{copy.footer.terms}</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bar">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.location}</span>
        </div>
      </div>

      <div className="footer-mark" aria-hidden="true">
        {copy.footer.mark}
      </div>
    </footer>
  )
}
