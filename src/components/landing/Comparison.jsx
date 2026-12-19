export default function Comparison({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="split" id="how">
      <div className="wrap">
        <h2 className="section-title" lang={textLang}>
          {copy.compare.title}
        </h2>

        <div className="compare">
          <div className="wall" data-label={copy.compare.wallLabel} aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => (
              <div className="wall-row" key={index}>
                <b>*</b>
                <span />
              </div>
            ))}
          </div>

          <div className="calm">
            <p lang={textLang}>{copy.compare.calm}</p>
            <small lang={textLang}>{copy.compare.calmNote}</small>
          </div>
        </div>
      </div>
    </section>
  )
}
