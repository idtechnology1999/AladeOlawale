import { AboutPreview } from '@/components/sections/AboutPreview'
import { BooksPreview } from '@/components/sections/BooksPreview'
import { CallToAction } from '@/components/sections/CallToAction'
import { HomeHero } from '@/components/sections/HomeHero'
import { LogoStrip } from '@/components/sections/LogoStrip'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { NewsletterSection } from '@/components/NewsletterSection'

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <LogoStrip />
      <ServicesSection />
      <AboutPreview />
      <BooksPreview />
      <CallToAction />
      <NewsletterSection />
    </main>
  )
}
