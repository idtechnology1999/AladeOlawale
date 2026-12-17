import Image from 'next/image'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

type Retailer = {
  name: string
  logo: string
  href?: string
}

export function RetailerCard({ retailer }: { retailer: Retailer }) {
  const content = (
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
  )

  if (!retailer.href) {
    return (
      <div
        aria-disabled="true"
        className="flex min-h-44 items-center justify-between rounded-3xl border border-[var(--line)] bg-white p-8 text-3xl font-semibold text-[var(--muted)]"
      >
        {content}
      </div>
    )
  }

  return (
    <a
      className="group flex min-h-44 items-center justify-between rounded-3xl border border-[var(--line)] bg-white p-8 text-3xl font-semibold transition hover:-translate-y-1 hover:border-[var(--orange)] hover:shadow-xl"
      href={retailer.href}
      rel="noreferrer"
      target="_blank"
    >
      {content}
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--cream)] text-[var(--orange)] transition group-hover:bg-[var(--orange)] group-hover:text-white">
        <ArrowIcon />
      </span>
    </a>
  )
}
