import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'

export function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-[var(--orange)] px-5 py-20 text-white md:px-10 md:py-28 lg:px-16">
      <div className="absolute -right-16 -top-32 h-96 w-96 rounded-full border border-white/20" />
      <div className="relative mx-auto max-w-[1100px] text-center">
        <p className="eyebrow">READY TO TAKE YOUR NEXT STEP?</p>
        <h2 className="mt-6 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
          Growth starts with a decision.
        </h2>
        <p className="mx-auto mt-7 max-w-3xl leading-relaxed">
          Whether you need guidance, want to develop yourself, or are looking to improve your
          organisation, let&apos;s explore how we can make progress together.
        </p>
        <p className="mt-5 font-bold">Your next step could make all the difference.</p>
        <ButtonLink className="mt-8" href="/contact" variant="dark">
          LET&apos;S TALK <ArrowIcon />
        </ButtonLink>
      </div>
    </section>
  )
}
