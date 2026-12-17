import Link from 'next/link'
import { MobileNavigation } from '@/components/MobileNavigation'

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/#growth-letter', label: 'Growth Letter' },
  { href: '/contact', label: 'Contact' },
]

const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/theolawalealade/'],
  ['Facebook', 'https://www.facebook.com/theolawalealade'],
  ['Instagram', 'https://www.instagram.com/theolawalealade/'],
  ['TikTok', 'https://www.tiktok.com/@theolawalealade'],
  ['X', 'https://x.com/theolawalealade'],
  ['YouTube', 'https://www.youtube.com/@theolawalealade'],
]

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  )
}

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[var(--ink)]/90 text-white shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="mx-auto flex min-h-24 max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
        <Link className="text-[19px] font-extrabold tracking-[0.18em]" href="/">
          OLAWALE ALADE
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link className="nav-link" href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
        </nav>
        <MobileNavigation items={navigation} />
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ink)] text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 md:px-10 lg:grid-cols-[1fr_auto] lg:px-16 lg:py-20">
        <div>
          <Link className="text-[22px] font-extrabold tracking-[0.18em]" href="/">
            OLAWALE ALADE
          </Link>
          <p className="mt-5 max-w-xl text-white/70">Helping People Grow and Move Forward.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <nav aria-label="Footer" className="grid content-start gap-3">
            {navigation.map((item) => (
              <Link className="text-white/75 hover:text-white" href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="grid content-start gap-3">
            {socials.map(([label, href]) => (
              <a
                className="text-white/75 hover:text-white"
                href={href}
                key={label}
                rel="noreferrer"
                target="_blank"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-[16px] text-white/55">
        © {new Date().getFullYear()} Olawale Alade
      </div>
    </footer>
  )
}

export function PageHero({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] px-5 pb-20 pt-40 text-white md:px-10 md:pb-28 md:pt-48 lg:px-16">
      <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
      <div className="absolute right-16 top-28 h-32 w-32 rounded-full bg-[var(--orange)]/80 blur-3xl" />
      <div className="relative mx-auto max-w-[1312px]">
        {eyebrow && <p className="eyebrow text-[var(--orange-light)]">{eyebrow}</p>}
        <h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl lg:text-[92px]">
          {title}
        </h1>
      </div>
    </section>
  )
}
