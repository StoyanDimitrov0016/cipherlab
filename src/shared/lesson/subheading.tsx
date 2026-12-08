import type { ReactNode } from 'react'

interface SubheadingProps {
  readonly children: ReactNode
}

export function Subheading({ children }: SubheadingProps) {
  return <h3 className="mt-12 text-xl font-semibold text-foreground">{children}</h3>
}
