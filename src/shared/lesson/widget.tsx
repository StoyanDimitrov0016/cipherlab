import type { ReactNode } from 'react'

interface WidgetProps {
  /** Accessible name only. Nothing is printed: the prose above already says what this is. */
  readonly label: string
  readonly children: ReactNode
}

/** The one framed area on the page, reserved for things you operate. No title, no chrome. */
export function Widget({ label, children }: WidgetProps) {
  return (
    <section aria-label={label} className="mt-8 rounded-xl border p-5 sm:p-6">
      {children}
    </section>
  )
}
