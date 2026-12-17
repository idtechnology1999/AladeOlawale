import { RetailerCard } from '@/components/sections/RetailerCard'
import { PageHero } from '@/components/SiteChrome'
import { retailers } from '@/lib/site-content'

export default function BuyBookPage() {
  return (
    <main>
      <PageHero eyebrow="BUY NOW" title="The Opposite of Success" />
      <section className="section-shell">
        <div className="mx-auto grid max-w-[1100px] gap-5 md:grid-cols-2">
          {retailers.map((retailer) => (
            <RetailerCard key={retailer.name} retailer={retailer} />
          ))}
        </div>
      </section>
    </main>
  )
}
