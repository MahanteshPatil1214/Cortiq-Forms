import Link from "next/link"

export default function ClosingCta({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="wrap">
        <div className="rounded-2xl border border-line bg-cream px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="text-sm font-semibold text-mut">Ready in 60 seconds</p>
          <h2
            lang={textLang}
            className="mt-2 font-display text-3xl leading-[1.1] text-ink sm:text-5xl"
          >
            {copy.closing}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-mut">
            Create a focused conversational form and share it with your team or customers today.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/create" className="btn w-full sm:w-auto">
              {copy.top}
            </Link>
            <Link href="/forms" className="btn-outline w-full sm:w-auto">
              {copy.footer.myForms}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
