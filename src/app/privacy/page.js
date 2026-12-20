import Link from "next/link"

import BrandMark from "../../components/ui/BrandMark"

export const metadata = {
  title: "Privacy policy | Cortiq Forms",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-cream/60 px-6 py-16 text-ink">
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-8 shadow-soft sm:p-10">
        <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-bold text-ink">
          <BrandMark />
          <span>Cortiq Forms</span>
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-accent">Legal</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink">Privacy policy</h1>
        <p className="mt-4 text-base leading-relaxed text-mut">
          This page is a placeholder. The full privacy policy will be published before launch.
        </p>
        <Link href="/" className="btn mt-8">
          Back to home
        </Link>
      </div>
    </main>
  )
}
