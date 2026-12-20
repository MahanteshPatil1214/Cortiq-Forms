export default function IndiaBento({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="border-t border-line bg-cream py-14 sm:py-20">
      <div className="wrap">
        <p className="text-sm font-semibold text-mut">Built for India</p>
        <h2
          lang={textLang}
          className="mt-2 font-display text-3xl leading-[1.15] text-ink sm:text-4xl"
        >
          {copy.bento.title}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6">
            <div className="self-end rounded-2xl rounded-br-sm border border-line bg-cream px-4 py-3 text-sm text-ink">
              <span lang={textLang}>{copy.bento.bubble}</span>
              <u className="mt-1 block font-semibold text-ink">{copy.bento.link}</u>
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-2xl text-ink">
                {copy.bento.shareTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.shareBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-2xl font-bold text-ink">
              {copy.bento.scripts.map((item) => (
                <span key={item.lang} lang={item.lang}>
                  {item.text}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-2xl text-ink">
                {copy.bento.languageTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.languageBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6">
            <div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream ring-1 ring-line" aria-hidden="true">
                <div className="h-full w-[14%] rounded-full bg-ink" />
              </div>
              <small lang={textLang} className="mt-2 block text-sm font-medium text-mut">
                {copy.bento.pageWeight}
              </small>
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-2xl text-ink">
                {copy.bento.lightTitle}
              </h3>
              <p lang={textLang} className="mt-1.5 text-sm leading-relaxed text-mut">
                {copy.bento.lightBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-cream px-3 py-1.5 text-sm font-semibold text-ink">
              <span>ap-south-1 · Mumbai</span>
            </div>
            <div className="mt-6">
              <h3 lang={textLang} className="font-display text-2xl text-ink">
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
