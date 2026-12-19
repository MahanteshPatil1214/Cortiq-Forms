export default function IndiaBento({ lang, copy }) {
  const textLang = lang === "hi" ? "hi" : undefined

  return (
    <section className="bento-section">
      <div className="wrap">
        <h2 className="section-title" lang={textLang}>
          {copy.bento.title}
        </h2>

        <div className="bento-grid">
          <div className="tile tile-share">
            <div className="bubble">
              <span lang={textLang}>{copy.bento.bubble}</span>
              <u>{copy.bento.link}</u>
            </div>
            <div>
              <h3 lang={textLang}>{copy.bento.shareTitle}</h3>
              <p lang={textLang}>{copy.bento.shareBody}</p>
            </div>
          </div>

          <div className="tile tile-language">
            <div className="scripts">
              {copy.bento.scripts.map((item) => (
                <span key={item.lang} lang={item.lang}>
                  {item.text}
                </span>
              ))}
            </div>
            <div>
              <h3 lang={textLang}>{copy.bento.languageTitle}</h3>
              <p lang={textLang}>{copy.bento.languageBody}</p>
            </div>
          </div>

          <div className="tile">
            <div>
              <div className="meter" aria-hidden="true">
                <i />
              </div>
              <small lang={textLang}>{copy.bento.pageWeight}</small>
            </div>
            <div>
              <h3 lang={textLang}>{copy.bento.lightTitle}</h3>
              <p lang={textLang}>{copy.bento.lightBody}</p>
            </div>
          </div>

          <div className="tile tile-data">
            <div className="pin" aria-hidden="true" />
            <div>
              <h3 lang={textLang}>{copy.bento.mumbaiTitle}</h3>
              <p lang={textLang}>{copy.bento.mumbaiBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
