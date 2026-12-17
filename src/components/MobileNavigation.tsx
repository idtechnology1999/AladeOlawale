'use client'

import Link from 'next/link'
import { useRef, type MouseEvent } from 'react'

type NavigationItem = {
  href: string
  label: string
}

export function MobileNavigation({ items }: { items: NavigationItem[] }) {
  const menuRef = useRef<HTMLDetailsElement>(null)

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, item: NavigationItem) => {
    menuRef.current?.removeAttribute('open')

    if (item.href !== '/#growth-letter') return

    const growthLetter = document.getElementById('growth-letter')
    if (!growthLetter) return

    event.preventDefault()
    window.history.replaceState(null, '', '#growth-letter')
    growthLetter.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <details className="mobile-menu relative lg:hidden" ref={menuRef}>
      <summary className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-full border border-white/40">
        <span className="sr-only">Open navigation</span>
        <span className="grid gap-1.5">
          <span className="h-0.5 w-5 bg-current" />
          <span className="h-0.5 w-5 bg-current" />
        </span>
      </summary>
      <nav
        aria-label="Mobile navigation"
        className="absolute right-0 top-14 grid w-64 gap-1 rounded-2xl bg-[var(--cream)] p-3 text-[var(--ink)] shadow-2xl"
      >
        {items.map((item) => (
          <Link
            className="rounded-xl px-4 py-3 font-semibold hover:bg-[var(--paper)]"
            href={item.href}
            key={item.label}
            onClick={(event) => handleNavigation(event, item)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </details>
  )
}
