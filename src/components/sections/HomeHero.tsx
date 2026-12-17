import Image from 'next/image'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'

export function HomeHero() {
  return (
    <section className="relative min-h-[900px] overflow-hidden bg-[var(--ink)] text-white">
      <Image
        alt="Olawale Alade speaking during a digital literacy training"
        className="object-cover object-[58%_center] opacity-45 lg:object-[65%_center] lg:opacity-60"
        fill
        priority
        sizes="100vw"
        src="/assets/portraits/hero-speaking.jpg"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(21,31,35,.98)_0%,rgba(21,31,35,.9)_42%,rgba(21,31,35,.12)_78%)]" />
      <div className="relative mx-auto flex min-h-[900px] max-w-[1440px] items-end px-5 pb-24 pt-40 md:px-10 md:pb-28 lg:px-16">
        <div className="max-w-4xl">
          <p className="eyebrow text-[var(--orange-light)]">OLAWALE ALADE</p>
          <h1 className="mt-6 text-5xl font-semibold leading-[0.96] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[96px]">
            Helping People Grow and Move Forward.
          </h1>
          <p className="mt-8 max-w-3xl text-[20px] leading-relaxed text-white/78 md:text-[22px]">
            Everyone has room to grow, new possibilities to explore, and more to contribute.
            Sometimes, all it takes is the right knowledge, perspective, and guidance to make that
            happen.
          </p>
          <p className="mt-8 text-[22px] font-semibold">Ready to take your next step?</p>
          <ButtonLink className="mt-7" href="/contact">
            GET STARTED TODAY <ArrowIcon />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
