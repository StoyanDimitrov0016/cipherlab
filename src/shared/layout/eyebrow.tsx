import type { ReactNode } from 'react'

interface EyebrowProps {
  readonly children: ReactNode
}

export function Eyebrow({ children }: EyebrowProps) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
      {children}
    </p>
  )
}
