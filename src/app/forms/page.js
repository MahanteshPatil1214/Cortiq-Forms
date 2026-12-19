import Link from "next/link"

export default function FormsPage() {
  return (
    <main className="min-h-screen bg-cream px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Your workspace</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">My forms</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Your forms will live here. Start with one and share it in a tap.
        </p>
        <Link
          href="/create"
          className="mt-8 inline-flex min-h-12 items-center rounded-2xl bg-accent px-6 py-3 text-base font-semibold text-white hover:bg-accent-strong"
        >
          Create a form
        </Link>
      </div>
    </main>
  )
}
