import {
  Bricolage_Grotesque,
  Hind,
  Noto_Sans_Bengali,
  Noto_Sans_Tamil,
} from "next/font/google"

import "./globals.css"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "800"],
  variable: "--font-bricolage",
})

const hind = Hind({
  subsets: ["devanagari", "latin"],
  display: "swap",
  weight: ["400", "600"],
  variable: "--font-hind",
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
    "Cortiq Forms is an Indian form builder where people answer one question at a time, in the language they think in.",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${hind.variable} ${tamil.variable} ${bengali.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-fg antialiased">{children}</body>
    </html>
  )
}
