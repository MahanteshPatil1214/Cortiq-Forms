"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { createClient } from "../../lib/supabase/client"

export default function UserMenu({ lang = "en" }) {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const supabase = createClient()
    let active = true

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return
      setUser(data?.user ?? null)
      setReady(true)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setReady(true)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!open) return

    function onPointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    setOpen(false)
    setUser(null)
    router.push("/")
    router.refresh()
  }

  const signInLabel = lang === "hi" ? "साइन इन" : "Sign in"
  const signOutLabel = lang === "hi" ? "साइन आउट" : "Sign out"

  if (!ready || !user) {
    return (
      <Link
        href="/login"
        lang={lang === "hi" ? "hi" : undefined}
        className="rounded-lg px-3 py-2 text-sm font-semibold text-mut transition-colors hover:bg-cream hover:text-ink"
      >
        {signInLabel}
      </Link>
    )
  }

  const email = user.email || ""
  const initial = (email.trim()[0] || "U").toUpperCase()

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={email ? `Account menu for ${email}` : "Account menu"}
        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-cream text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-white"
      >
        {initial}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-60 rounded-xl border border-line bg-white p-2 shadow-soft"
        >
          <div className="border-b border-line px-3 py-2">
            <p className="truncate text-xs font-medium text-muted">Signed in as</p>
            <p className="truncate text-sm font-semibold text-ink">{email}</p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            lang={lang === "hi" ? "hi" : undefined}
            className="mt-1 flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50"
          >
            {signOutLabel}
          </button>
        </div>
      )}
    </div>
  )
}
