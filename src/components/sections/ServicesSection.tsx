import Link from 'next/link'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { services } from '@/lib/site-content'

export function ServicesSection() {
  return (
    <section className="section-shell">
      <div className="mx-auto max-w-[1312px]">
        <p className="eyebrow">HOW I CAN HELP</p>
        <div className="mt-8 grid border-l border-t border-[var(--line)] lg:grid-cols-2">
          {services.map((service) => (
            <Link
              className="group border-b border-r border-[var(--line)] bg-[var(--paper)] p-7 transition hover:bg-white md:p-10 lg:p-12"
              href="/contact"
              key={service.title}
            >
              <div className="flex items-start justify-between gap-6">
                <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                  {service.title}
                </h2>
                <span className="font-bold text-[var(--orange)]">{service.number}</span>
              </div>
              <p className="mt-8 max-w-xl leading-relaxed text-[var(--muted)]">{service.text}</p>
              <span className="mt-8 inline-flex items-center gap-3 font-bold text-[var(--orange)]">
                LET&apos;S TALK <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
