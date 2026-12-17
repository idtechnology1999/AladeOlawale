import { ContactForm } from '@/components/Forms'
import { PageHero } from '@/components/SiteChrome'

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="CONTACT" title="Ready to take your next step?" />
      <section className="section-shell">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
              Growth starts with a decision.
            </h2>
            <p className="mt-7 leading-relaxed text-[var(--muted)]">
              Whether you need guidance, want to develop yourself, or are looking to improve your
              organisation, let&apos;s explore how we can make progress together.
            </p>
            <p className="mt-6 font-bold">Your next step could make all the difference.</p>
          </div>
          <div className="rounded-[2rem] border border-[var(--line)] bg-white p-6 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
