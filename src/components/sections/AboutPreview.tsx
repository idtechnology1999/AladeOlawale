import Image from 'next/image'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

export function AboutPreview() {
  return (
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
            <ButtonLink className="mt-9" href="/about" variant="secondary">
              READ BIO <ArrowIcon />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
