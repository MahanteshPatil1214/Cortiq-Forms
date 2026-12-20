export default function Comparison({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="border-t border-line bg-white py-14 sm:py-20" id="how">
      <div className="wrap">
        <p className="text-sm font-semibold text-mut">Why conversational forms work</p>
        <h2
          lang={textLang}
          className="mt-2 font-display text-3xl leading-[1.15] text-ink sm:text-4xl"
        >
          {copy.compare.title}
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-cream p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-ink">Traditional scrolling form</span>
              <span className="rounded-full border border-line bg-white px-3 py-1 text-sm font-medium text-mut">
                All fields at once
              </span>
            </div>

            <div
              className="mt-4 overflow-hidden rounded-xl border border-line bg-white p-4 text-sm"
              aria-hidden="true"
            >
              <div className="flex items-center justify-between border-b border-line pb-2 text-sm">
                <span className="font-medium text-mut">Page 1 of 1</span>
                <span className="font-semibold text-ink">31 required fields</span>
              </div>

              <div className="mt-3 space-y-2.5">
                {[
                  "1. Full name *",
                  "2. Email address *",
                  "3. Department *",
                  "4. Location *",
                ].map((field) => (
                  <div key={field}>
                    <p className="text-sm font-medium text-ink">{field}</p>
                    <div className="mt-1 h-8 rounded-lg border border-line bg-cream" />
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm text-mut">Long scroll, high drop-off on mobile</p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-ink bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-ink">Cortiq Forms</span>
              <span className="rounded-full bg-ink px-3 py-1 text-sm font-medium text-white">
                Focused flow
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white">
              <div className="flex items-center justify-between border-b border-line bg-cream px-4 py-2.5 text-sm font-medium text-ink">
                <span>Team check-in</span>
                <span>1 of 4</span>
              </div>
              <div className="h-1 w-full bg-accent-soft">
                <div className="h-full w-1/4 bg-ink" />
              </div>

              <div className="p-5">
                <h3 lang={textLang} className="font-display text-2xl leading-[1.25] text-ink">
                  {copy.compare.calm}
                </h3>
                <p lang={textLang} className="mt-1.5 text-sm text-mut">
                  {lang === "hi"
                    ? copy.compare.calmNote
                    : "How clear are your team goals for this quarter?"}
                </p>

                <div className="mt-4 space-y-2">
                  {["Very clear", "Somewhat clear", "Needs alignment"].map((label, idx) => (
                    <div
                      key={label}
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-line bg-white px-4 text-sm font-medium text-ink"
                    >
                      <span>{label}</span>
                      <span className="text-mut">{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm font-medium text-ink">One question at a time, built for thumbs</p>
          </div>
        </div>
      </div>
    </section>
  )
}
