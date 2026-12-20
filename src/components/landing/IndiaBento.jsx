export default function IndiaBento({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="border-t border-line bg-cream/40 py-20">
      <div className="wrap">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
          Built for India
        </p>
        <h2
          lang={textLang}
          className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          {copy.bento.title}
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div className="self-end rounded-2xl rounded-br-sm border border-line bg-cream px-4 py-3 text-sm text-ink">
              <span lang={textLang}>{copy.bento.bubble}</span>
              <u className="mt-1 block font-semibold text-accent">{copy.bento.link}</u>
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-xl font-bold text-ink">
                {copy.bento.shareTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.shareBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-display text-2xl font-bold text-accent">
              {copy.bento.scripts.map((item) => (
                <span key={item.lang} lang={item.lang}>
                  {item.text}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-xl font-bold text-ink">
                {copy.bento.languageTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.languageBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream ring-1 ring-line" aria-hidden="true">
                <div className="h-full w-[14%] rounded-full bg-accent" />
              </div>
              <small lang={textLang} className="mt-2 block text-xs font-semibold text-muted">
                {copy.bento.pageWeight}
              </small>
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-xl font-bold text-ink">
                {copy.bento.lightTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.lightBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-cream px-3 py-1.5 text-xs font-semibold text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>ap-south-1 · Mumbai</span>
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-xl font-bold text-ink">
                {copy.bento.mumbaiTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.mumbaiBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
