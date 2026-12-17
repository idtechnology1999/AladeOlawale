import Image from 'next/image'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ui/ArrowIcon'

type Book = {
  title: string
  image: string
  description: string[]
  href: string
}

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white">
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
        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em]">{book.title}</h2>
        <div className="mt-6">
          {book.description.map((paragraph) => (
            <p className="mt-4 leading-relaxed text-[var(--muted)] first:mt-0" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <Link className="button-primary mt-8 self-start" href={book.href}>
          BUY NOW <ArrowIcon />
        </Link>
      </div>
    </article>
  )
}
