import { BookCard } from '@/components/sections/BookCard'
import { NewsletterSection } from '@/components/NewsletterSection'
import { PageHero } from '@/components/SiteChrome'
import { books } from '@/lib/site-content'

export default function BooksPage() {
  return (
    <main>
      <PageHero eyebrow="BOOKS" title="Books by Olawale Alade" />
      <section className="section-shell">
        <div className="mx-auto max-w-[1312px]">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow">ALL BOOKS</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {books.map((book) => (
              <BookCard book={book} key={book.title} />
            ))}
          </div>
        </div>
      </section>
      <NewsletterSection />
    </main>
  )
}
