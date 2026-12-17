import { PageHero } from '@/components/SiteChrome'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'

export default function NotFound() {
  return (
    <main>
      <PageHero eyebrow="404" title="Page Not Found" />
      <section className="section-shell">
        <div className="mx-auto max-w-[1312px]">
          <p className="text-xl text-[var(--muted)]">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <ButtonLink className="mt-8" href="/">
            BACK TO HOME <ArrowIcon />
          </ButtonLink>
        </div>
      </section>
    </main>
  )
}
