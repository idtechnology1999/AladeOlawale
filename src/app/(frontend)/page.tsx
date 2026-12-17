import Image from 'next/image'
import Link from 'next/link'
import { NewsletterSection } from '@/components/NewsletterSection'
import { ArrowIcon } from '@/components/SiteChrome'

const logos = [
  {
    src: '/assets/logos/beyond-solutionz.jpg',
    alt: 'Beyond Solutionz',
    round: true,
  },
  { src: '/assets/logos/dsas.png', alt: 'DSAS' },
  {
    src: '/assets/logos/dwta.png',
    alt: 'Digital World Tech Academy',
    round: true,
  },
  { src: '/assets/logos/rbs.png', alt: 'RBS' },
  { src: '/assets/logos/nitda.png', alt: 'NITDA' },
  { src: '/assets/logos/mind-the-gap.png', alt: 'Mind the Gap' },
]

const services = [
  {
    number: '01',
    title: 'Coaching',
    text: 'Sometimes, you need clarity, direction, or someone to help you see things differently. Through personalised coaching, I help you gain perspective, recognise opportunities, and take meaningful steps towards your goals.',
  },
  {
    number: '02',
    title: 'Consultation',
    text: "Have a challenge, an idea, or an important decision to make? Let's explore the possibilities, identify practical solutions, and find a better way forward.",
  },
  {
    number: '03',
    title: 'Personal Development',
    text: 'Growth begins with you. Develop better thinking, stronger habits, greater self-awareness, and the discipline to become more intentional about your life.',
  },
  {
    number: '04',
    title: 'Training',
    text: 'Knowledge should translate into ability. I deliver practical training that helps individuals, schools, and organisations build relevant competencies, embrace technology, and improve how they work.',
  },
]

export default function HomePage() {
  return (
    <main>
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
            <Link className="button-primary mt-7" href="/contact">
              GET STARTED TODAY <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--line)] bg-white px-5 py-8 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1312px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <div
              className="flex h-28 items-center justify-center rounded-xl border border-[var(--line)] bg-white p-5 grayscale transition hover:grayscale-0"
              key={logo.src}
            >
              <div
                className={
                  logo.round
                    ? 'relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white'
                    : 'relative h-14 w-full'
                }
              >
                <Image
                  alt={logo.alt}
                  className={logo.round ? 'object-cover' : 'object-contain'}
                  fill
                  sizes="180px"
                  src={logo.src}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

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

      <section className="overflow-hidden bg-[var(--cream)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[520px] lg:min-h-[800px]">
            <Image
              alt="Portrait of Olawale Alade"
              className="object-cover object-top"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              src="/assets/portraits/about-portrait.jpg"
            />
          </div>
          <div className="flex items-center px-5 py-16 md:px-10 lg:px-20 lg:py-24">
            <div className="max-w-2xl">
              <p className="eyebrow">ABOUT ME</p>
              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
                I believe growth begins with the willingness to become better.
              </h2>
              <p className="mt-8 leading-relaxed text-[var(--muted)]">
                I am Olawale Alade, a writer, educator, and technology professional passionate about
                learning, human development, critical thinking, and purposeful living.
              </p>
              <Link className="button-secondary mt-9" href="/about">
                READ BIO <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell overflow-hidden">
        <div className="mx-auto max-w-[1312px]">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">BOOKS</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
                Books by Olawale Alade
              </h2>
            </div>
            <Link className="button-secondary hidden md:inline-flex" href="/books">
              VIEW BOOKS <ArrowIcon />
            </Link>
          </div>
          <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:mx-0 md:px-0">
            <Link
              aria-label="View The Opposite of Success"
              className="group block w-[82vw] max-w-[560px] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--cream)] p-4 md:p-6"
              href="/books"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-[1.4rem] bg-white">
                <Image
                  alt="The Opposite of Success book by Olawale Alade"
                  className="object-contain transition duration-500 group-hover:scale-[1.02]"
                  fill
                  sizes="(max-width: 768px) 82vw, 560px"
                  src="/assets/book-mockup.jpeg"
                />
              </div>
            </Link>
          </div>
          <Link className="button-secondary mt-4 md:hidden" href="/books">
            VIEW BOOKS <ArrowIcon />
          </Link>
        </div>
      </section>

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
          <Link className="button-dark mt-8" href="/contact">
            LET&apos;S TALK <ArrowIcon />
          </Link>
        </div>
      </section>

      <NewsletterSection />
    </main>
  )
}
