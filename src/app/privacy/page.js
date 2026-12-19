import Link from "next/link"

export const metadata = {
  title: "Privacy policy | Cortiq Forms",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-paper px-6 py-16 text-fg">
      <div className="mx-auto max-w-2xl border-2 border-ink bg-white p-8 shadow-[4px_4px_0_rgb(16_18_43)]">
        <Link href="/" className="font-display text-2xl font-extrabold text-indigo">
          Cortiq Forms
        </Link>
        <h1 className="mt-8 font-display text-4xl font-extrabold">Privacy policy</h1>
        <p className="mt-4">
          This page is a placeholder. The full privacy policy will be published before launch.
        </p>
        <Link href="/" className="btn mt-8 inline-block">
          Back to home
        </Link>
      </div>
    </main>
  )
}
