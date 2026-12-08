import type { ReactNode } from 'react'

interface CaptionProps {
  readonly children: ReactNode
}

export function Caption({ children }: CaptionProps) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
      {children}
    </p>
  )
}
