import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google"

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

export const metadata = {
  title: "Cortiq Forms",
  description: "Build and share beautiful forms",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${devanagari.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-lg leading-relaxed text-ink antialiased">
        {children}
      </body>
    </html>
  )
}
