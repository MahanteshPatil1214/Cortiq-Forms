import ClosingCta from "../components/landing/ClosingCta"
import Comparison from "../components/landing/Comparison"
import Footer from "../components/landing/Footer"
import Header from "../components/landing/Header"
import Hero from "../components/landing/Hero"
import IndiaBento from "../components/landing/IndiaBento"
import { formFromParam, landingCopy } from "../lib/landing-copy.js"

export const metadata = {
  title: "Cortiq Forms: forms that ask first",
  description:
    "Ask one question at a time, in the language people think in. Built for how India fills forms.",
}

export default async function LandingPage({ searchParams }) {
  const params = await searchParams
  const lang = params?.lang === "hi" ? "hi" : "en"
  const formId = formFromParam(params?.form)
  const copy = landingCopy(lang)

  return (
    <main>
      <Header lang={lang} copy={copy} />
      <Hero lang={lang} copy={copy} formId={formId} />
      <Comparison lang={lang} copy={copy} />
      <IndiaBento lang={lang} copy={copy} />
      <ClosingCta lang={lang} copy={copy} />
      <Footer lang={lang} copy={copy} />
    </main>
  )
}
