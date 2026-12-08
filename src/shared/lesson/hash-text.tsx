import { cn } from 'cn'
import type { ReactNode } from 'react'

interface HashTextProps {
  readonly className?: string
  readonly children: ReactNode
}

/** Monospace block for hex digests: wraps anywhere, so 64 characters never overflow a card. */
export function HashText({ className, children }: HashTextProps) {
  return <p className={cn('font-mono text-sm leading-relaxed break-all', className)}>{children}</p>
}
