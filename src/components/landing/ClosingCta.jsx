import Link from "next/link"

export default function ClosingCta({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="bg-white py-20">
      <div className="wrap">
        <div className="rounded-2xl border border-line bg-cream/60 px-6 py-16 text-center sm:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
            Ready in 60 seconds
          </p>
          <h2
            lang={textLang}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl"
          >
            {copy.closing}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-mut">
            Create a clean, corporate conversational form and share it with your team or customers today.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/create" className="btn px-6 py-3 text-sm font-semibold">
              {copy.top}
            </Link>
            <Link href="/forms" className="btn-outline px-6 py-3 text-sm font-semibold">
              {copy.footer.myForms}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
