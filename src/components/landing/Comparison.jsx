export default function Comparison({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="border-t border-line bg-white py-20" id="how">
      <div className="wrap">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
          Why conversational forms win
        </p>
        <h2
          lang={textLang}
          className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          {copy.compare.title}
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Left: Traditional scrolling form */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-cream/60 p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-mut">
                Traditional scrolling form
              </span>
              <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-600 ring-1 ring-rose-200/70">
                High drop-off
              </span>
            </div>

            <div
              className="mt-4 overflow-hidden rounded-xl border border-line bg-white p-4 text-xs shadow-sm"
              aria-hidden="true"
            >
              <div className="flex items-center justify-between border-b border-line pb-2.5 text-[11px]">
                <span className="font-medium text-muted">Page 1 of 1</span>
                <span className="font-semibold text-rose-600">31 required fields (*)</span>
              </div>

              <div className="mt-3 space-y-2.5">
                <div>
                  <p className="font-semibold text-ink">
                    1. Full Legal Name <span className="text-rose-500">*</span>
                  </p>
                  <div className="mt-1 rounded-md border border-line bg-cream/50 px-2.5 py-1.5 text-[11px] text-muted">
                    As per government ID
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-ink">
                    2. Official Email Address <span className="text-rose-500">*</span>
                  </p>
                  <div className="mt-1 rounded-md border border-line bg-cream/50 px-2.5 py-1.5 text-[11px] text-muted">
                    name@company.com
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-ink">
                    3. Department / Cost Center <span className="text-rose-500">*</span>
                  </p>
                  <div className="mt-1 flex items-center justify-between rounded-md border border-line bg-cream/50 px-2.5 py-1.5 text-[11px] text-muted">
                    <span>-- Select department --</span>
                    <span>⌄</span>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-ink">
                    4. Years of Experience <span className="text-rose-500">*</span>
                  </p>
                  <div className="mt-1 flex flex-wrap gap-3 text-[11px] text-mut">
                    <span>○ 0–1</span>
                    <span>○ 1–3</span>
                    <span>○ 3–5</span>
                    <span>○ 5+</span>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-ink">
                    5. Primary Office Location <span className="text-rose-500">*</span>
                  </p>
                  <div className="mt-1 rounded-md border border-line bg-cream/50 px-2.5 py-1.5 text-[11px] text-muted">
                    City / Branch code
                  </div>
                </div>

                <div className="opacity-45">
                  <p className="font-semibold text-ink">
                    6. Reporting Manager Email <span className="text-rose-500">*</span>
                  </p>
                  <div className="mt-1 h-6 rounded-md border border-line bg-cream/40" />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-rose-600">
                Question 14 of 31 · 62% average drop-off
              </span>
              <span className="text-muted">Long scroll · Desktop-first</span>
            </div>
          </div>

          {/* Right: Cortiq Forms */}
          <div className="flex flex-col justify-between rounded-2xl border border-blue-200/80 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Cortiq Forms
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                Focused flow
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-line bg-cream/50 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-mut">
                <span>Team Pulse Check</span>
                <span className="text-accent">1 / 4</span>
              </div>
              <div className="h-1 w-full bg-line/60">
                <div className="h-full w-1/4 bg-accent" />
              </div>

              <div className="p-5 sm:p-6">
                <h3
                  lang={textLang}
                  className="font-display text-2xl font-extrabold tracking-tight text-ink"
                >
                  {copy.compare.calm}
                </h3>
                <p lang={textLang} className="mt-1.5 text-sm text-mut">
                  {lang === "hi"
                    ? copy.compare.calmNote
                    : "How clear are your team goals for this quarter?"}
                </p>

                <div className="mt-5 space-y-2">
                  {[
                    { label: "Very clear", key: "A" },
                    { label: "Somewhat clear", key: "B" },
                    { label: "Needs alignment", key: "C" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-ink"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-semibold text-muted">{item.key}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-emerald-700">
                84% completion · Avg. 48 sec
              </span>
              <span className="text-muted">Keyboard &amp; touch ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
