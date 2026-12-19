import {
  Fraunces,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google"

import "./globals.css"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
})

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
})

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  display: "swap",
  weight: ["400", "600", "700"],
  variable: "--font-noto-sans-bengali",
})

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  display: "swap",
  weight: ["400", "600", "700"],
  variable: "--font-noto-sans-tamil",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-fraunces",
})

const devanagariDisplay = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-devanagari",
})

export const metadata = {
  title: "Cortiq — Forms that feel like a conversation",
  description: "One question at a time, in the language people think in.",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${devanagari.variable} ${bengali.variable} ${tamil.variable} ${fraunces.variable} ${devanagariDisplay.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-lg leading-relaxed text-ink antialiased">
        {children}
      </body>
    </html>
  )
}
