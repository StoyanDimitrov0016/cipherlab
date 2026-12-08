import type { LucideIcon } from 'lucide-react'

export interface Fact {
  readonly icon: LucideIcon
  readonly title: string
  readonly text: string
}

interface FactsGridProps {
  readonly facts: readonly Fact[]
}

/** Short "notice this" points in columns: an icon, a title, a sentence. No boxes. */
export function FactsGrid({ facts }: FactsGridProps) {
  return (
    <ul className="mt-8 grid gap-8 sm:grid-cols-3">
      {facts.map(({ icon: Icon, title, text }) => (
        <li key={title}>
          <Icon className="size-5 text-primary" aria-hidden />
          <p className="mt-3 font-semibold">{title}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  )
}
