import Link from "next/link"

import AppHeader from "../../components/ui/AppHeader"
import Card from "../../components/ui/Card"

export default function FormsPage() {
  return (
    <div className="min-h-screen bg-cream/50 text-ink">
      <AppHeader active="forms" />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Your workspace</p>
          <h1 className="mt-2.5 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            My forms
          </h1>
          <p className="mt-3 max-w-xl text-lg text-mut">
            Your forms will live here. Start with one and share it in a tap.
          </p>
        </div>

        <Card className="mt-10 flex flex-col items-start justify-between gap-6 border border-line bg-white p-8 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
              Ready in 60 seconds
            </span>
            <h2 className="font-display text-2xl font-bold text-ink">Create your first form</h2>
            <p className="max-w-md text-base text-mut">
              Ask one question at a time in English, Hindi, or any Indian language — then share directly on WhatsApp.
            </p>
          </div>

          <Link href="/create" className="btn shrink-0 px-6 py-3 text-sm font-semibold">
            Create a form
          </Link>
        </Card>
      </main>
    </div>
  )
}
