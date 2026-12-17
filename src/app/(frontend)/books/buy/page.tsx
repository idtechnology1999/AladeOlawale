import Image from 'next/image'
import { ArrowIcon, PageHero } from '@/components/SiteChrome'

const retailers = [
  {
    name: 'Amazon',
    href: 'https://www.amazon.com/dp/9786729455',
    logo: '/assets/retailers/amazon.svg',
  },
  {
    name: 'Selar',
    href: 'https://selar.com/theoppositeofsuccess',
    logo: '/assets/retailers/selar.png',
  },
  {
    name: 'Bold Scholar',
    href: 'https://boldscholar.com/Home/PublicBookDetails?Id=729&slug=the-opposite-of-success',
    logo: '/assets/retailers/bold-scholar.png',
  },
]

export default function BuyBookPage() {
  return (
    <main>
      <PageHero eyebrow="BUY NOW" title="The Opposite of Success" />
      <section className="section-shell">
        <div className="mx-auto grid max-w-[1100px] gap-5 md:grid-cols-2">
          {retailers.map((retailer) => (
            <a
              className="group flex min-h-44 items-center justify-between rounded-3xl border border-[var(--line)] bg-white p-8 text-3xl font-semibold transition hover:-translate-y-1 hover:border-[var(--orange)] hover:shadow-xl"
              href={retailer.href}
              key={retailer.name}
              rel="noreferrer"
              target="_blank"
            >
              <span className="flex items-center gap-5">
                <span className="relative h-14 w-20 shrink-0">
                  <Image
                    alt={`${retailer.name} logo`}
                    className="object-contain"
                    fill
                    sizes="80px"
                    src={retailer.logo}
                  />
                </span>
                <span>{retailer.name}</span>
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--cream)] text-[var(--orange)] transition group-hover:bg-[var(--orange)] group-hover:text-white">
                <ArrowIcon />
              </span>
            </a>
          ))}
          <div
            aria-disabled="true"
            className="flex min-h-44 items-center justify-between rounded-3xl border border-[var(--line)] bg-white p-8 text-3xl font-semibold text-[var(--muted)]"
          >
            <span className="flex items-center gap-5">
              <span className="relative h-14 w-20 shrink-0">
                <Image
                  alt="Google Drive logo"
                  className="object-contain"
                  fill
                  sizes="80px"
                  src="/assets/retailers/google-drive.png"
                />
              </span>
              <span>Drive</span>
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}
