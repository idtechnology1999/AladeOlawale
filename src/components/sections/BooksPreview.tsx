import Image from 'next/image'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { books } from '@/lib/site-content'

export function BooksPreview() {
  const book = books[0]

  return (
    <section className="section-shell overflow-hidden">
      <div className="mx-auto max-w-[1312px]">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">BOOKS</p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
              Books by Olawale Alade
            </h2>
          </div>
          <ButtonLink className="hidden md:inline-flex" href="/books" variant="secondary">
            VIEW BOOKS <ArrowIcon />
          </ButtonLink>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:mx-0 md:px-0">
          <Link
            aria-label={`View ${book.title}`}
            className="group block w-[82vw] max-w-[560px] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--cream)] p-4 md:p-6"
            href="/books"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-[1.4rem] bg-white">
              <Image
                alt={`${book.title} by Olawale Alade`}
                className="object-contain transition duration-500 group-hover:scale-[1.02]"
                fill
                sizes="(max-width: 768px) 82vw, 560px"
                src={book.image}
              />
            </div>
          </Link>
        </div>
        <ButtonLink className="mt-4 md:hidden" href="/books" variant="secondary">
          VIEW BOOKS <ArrowIcon />
        </ButtonLink>
      </div>
    </section>
  )
}
