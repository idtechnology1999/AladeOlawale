import React from 'react'
import type { Metadata } from 'next'
import { Bricolage_Grotesque } from 'next/font/google'
import { SiteFooter, SiteHeader } from '@/components/SiteChrome'
import './styles.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
})

const title = 'Olawale Alade'
const description =
  'Olawale Alade is an author, educator, and personal development advocate helping individuals and organisations grow through coaching, consultation, practical training, and purposeful learning.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title,
  description,
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={bricolage.variable} lang="en">
      <body className="min-h-screen bg-[var(--paper)] text-[var(--ink)] antialiased">
        <div id="root" tabIndex={-1}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
