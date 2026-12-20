import {
  DM_Sans,
  Instrument_Serif,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
} from "next/font/google"

import "./globals.css"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  variable: "--font-instrument-serif",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
})

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  weight: ["400", "600", "700"],
  variable: "--font-noto-devanagari",
})

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  display: "swap",
  weight: ["700"],
  variable: "--font-noto-sans-tamil",
})

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  display: "swap",
  weight: ["700"],
  variable: "--font-noto-sans-bengali",
})

export const metadata = {
  title: "Cortiq Forms: forms that ask first",
  description:
    "Cortiq Forms is a form builder where people answer one question at a time, in the language they think in.",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${devanagari.variable} ${tamil.variable} ${bengali.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-paper font-sans text-fg antialiased">
        {children}
      </body>
    </html>
  )
}
