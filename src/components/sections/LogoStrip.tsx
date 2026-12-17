import Image from 'next/image'
import { logos } from '@/lib/site-content'

export function LogoStrip() {
  return (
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
  )
}
