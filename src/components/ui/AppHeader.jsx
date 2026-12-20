"use client"

import { useState } from "react"
import Link from "next/link"

import BrandMark from "./BrandMark"
import UserMenu from "./UserMenu"

export default function AppHeader({ active = "", rightSlot = null }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = [
    { href: "/#how", label: "Why one at a time", key: "how" },
    { href: "/forms", label: "My forms", key: "forms" },
    { href: "/#templates", label: "Templates", key: "templates" },
  ]

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-2">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight text-ink sm:text-lg"
        >
          <BrandMark className="h-6 w-6 sm:h-7 sm:w-7" />
          <span>Cortiq Forms</span>
        </Link>

        <nav aria-label="App navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.key
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "font-semibold text-ink underline underline-offset-4" : "text-mut hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {rightSlot}
          <div className="hidden md:block">
            <UserMenu />
          </div>
          <Link
            href="/create"
            className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-black sm:min-h-[44px] sm:px-4"
          >
            Create
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-white text-ink md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink hover:bg-cream"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 border-t border-line pt-3">
              <UserMenu />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
