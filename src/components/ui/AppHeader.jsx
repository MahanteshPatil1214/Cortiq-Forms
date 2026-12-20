import Link from "next/link"

import BrandMark from "./BrandMark"
import UserMenu from "./UserMenu"

export default function AppHeader({ active = "", rightSlot = null }) {
  const navItems = [
    { href: "/#how", label: "Why one at a time", key: "how" },
    { href: "/forms", label: "My forms", key: "forms" },
    { href: "/#templates", label: "Templates", key: "templates" },
  ]

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
          <BrandMark />
          <span>Cortiq Forms</span>
        </Link>

        <nav aria-label="App navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.key
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "font-semibold text-accent" : "text-mut hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          {rightSlot}
          <UserMenu />
          <Link href="/create" className="btn px-4 py-2 text-sm">
            Start a form
          </Link>
        </div>
      </div>
    </header>
  )
}
