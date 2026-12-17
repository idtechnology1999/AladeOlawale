import Image from 'next/image'
import Link from 'next/link'
import { NewsletterSection } from '@/components/NewsletterSection'
import { ArrowIcon, PageHero } from '@/components/SiteChrome'

const books = [
  {
    title: 'The Opposite of Success: Beyond What We Call Failure',
    image: '/assets/book-mockup.jpeg',
    description: [
      'The illusion shatters once you look beyond the single outcome. And in this book, that insight is not about blind persistence or celebrating failure, but about clarity. Welcome to a journey that challenges conventional ideas about success, redefines what we call failure, and reveals what truly moves you forward.',
      'Because sometimes, the greatest obstacle to success is not failure itself, but what you do—or fail to do—after it.',
    ],
    href: '/books/buy',
  },
]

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
              <article
                className="flex flex-col overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white"
                key={book.title}
              >
                <Link
                  aria-label={`View ${book.title}`}
                  className="group relative aspect-square w-full overflow-hidden bg-[var(--cream)] p-4"
                  href={book.href}
                >
                  <Image
                    alt={`${book.title} by Olawale Alade`}
                    className="object-contain p-4 transition duration-500 group-hover:scale-[1.02]"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    src={book.image}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em]">
                    {book.title}
                  </h2>
                  <div className="mt-6">
                    {book.description.map((paragraph) => (
                      <p
                        className="mt-4 leading-relaxed text-[var(--muted)] first:mt-0"
                        key={paragraph}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <Link className="button-primary mt-8 self-start" href={book.href}>
                    BUY NOW <ArrowIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <NewsletterSection />
    </main>
  )
}
