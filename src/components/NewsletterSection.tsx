import { GrowthLetterForm } from '@/components/Forms'

export function NewsletterSection() {
  return (
    <section className="section-shell scroll-mt-8 bg-white" id="growth-letter">
      <div className="mx-auto max-w-[1312px]">
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="eyebrow">NEWSLETTER</p>
            <p className="mt-4 font-semibold uppercase tracking-[0.14em] text-[var(--orange)]">
              Weekly dispatch
            </p>
          </div>
          <div>
            <h2 className="text-5xl font-semibold tracking-[-0.04em] md:text-7xl">Growth Letter</h2>
            <p className="mt-5 text-xl text-[var(--muted)] md:text-2xl">
              One useful idea every week.
            </p>
          </div>
        </div>
        <GrowthLetterForm />
      </div>
    </section>
  )
}
