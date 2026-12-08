import { Info, Lightbulb, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type CalloutKind = 'note' | 'takeaway' | 'warning'

interface CalloutProps {
  readonly kind?: CalloutKind
  readonly title: string
  readonly children: ReactNode
}

const ICONS: Record<CalloutKind, LucideIcon> = {
  note: Info,
  takeaway: Lightbulb,
  warning: TriangleAlert,
}

const TONES: Record<CalloutKind, string> = {
  note: 'border-muted-foreground/50 text-muted-foreground',
  takeaway: 'border-primary text-primary',
  warning: 'border-signal text-signal',
}

/** An aside in the flow of the text: a thin rule, an icon and a title. Deliberately not a box. */
export function Callout({ kind = 'note', title, children }: CalloutProps) {
  const Icon = ICONS[kind]
  return (
    <aside className={`mt-6 max-w-[66ch] border-l-2 pl-4 ${TONES[kind]}`}>
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Icon className="size-4" aria-hidden />
        {title}
      </p>
      <p className="mt-1 text-sm leading-6 text-foreground/80">{children}</p>
    </aside>
  )
}
