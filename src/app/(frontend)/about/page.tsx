import Image from 'next/image'
import { NewsletterSection } from '@/components/NewsletterSection'
import { PageHero } from '@/components/SiteChrome'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT ME"
        title="I believe growth begins with the willingness to become better."
      />
      <section className="section-shell">
        <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative min-h-[580px] overflow-hidden rounded-[2rem] lg:min-h-[820px]">
            <Image
              alt="Olawale Alade"
              className="object-cover object-top"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 44vw"
              src="/assets/portraits/about-portrait.jpg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="leading-relaxed">
              I am Olawale Alade, a writer, educator, and technology professional passionate about
              learning, human development, critical thinking, and purposeful living.
            </p>
            <p className="mt-6 leading-relaxed">
              My work is centred on helping people discover new possibilities, develop their
              capabilities, and make more intentional decisions.
            </p>
            <p className="mt-6 leading-relaxed">
              Through teaching, writing, coaching, and practical initiatives, I explore ways to make
              knowledge useful, encourage independent thinking, and inspire meaningful personal and
              professional growth.
            </p>
            <p className="mt-6 leading-relaxed">
              I believe that becoming better is a continuous process. It requires curiosity,
              discipline, openness to learning, and the courage to put knowledge into action.
            </p>
            <p className="mt-8 text-2xl font-semibold leading-relaxed">
              My work is about creating opportunities for people to learn, grow, and move forward.
            </p>
            <ButtonLink className="mt-10 self-start" href="/contact">
              LET&apos;S TALK <ArrowIcon />
            </ButtonLink>
          </div>
        </div>
      </section>
      <NewsletterSection />
    </main>
  )
}
