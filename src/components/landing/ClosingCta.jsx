import Link from "next/link"

export default function ClosingCta({ lang, copy }) {
  return (
    <section className="closing">
      <div className="wrap">
        <p lang={lang === "hi" ? "hi" : undefined}>{copy.closing}</p>
        <Link href="/create" className="btn">
          {copy.top}
        </Link>
      </div>
    </section>
  )
}
