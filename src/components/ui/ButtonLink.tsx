import Link from 'next/link'
import type { ReactNode } from 'react'

type ButtonLinkProps = {
  children: ReactNode
  href: string
  variant?: 'primary' | 'secondary' | 'dark'
  className?: string
}

export function ButtonLink({
  children,
  href,
  variant = 'primary',
  className = '',
}: ButtonLinkProps) {
  return (
    <Link className={`button-${variant} ${className}`.trim()} href={href}>
      {children}
    </Link>
  )
}
