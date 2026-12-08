import type { ReactNode } from 'react'

interface WidgetStageProps {
  readonly title: string
  readonly children: ReactNode
}

/** A plain label for one part of a bigger widget. No prose here: explanations live on the page. */
export function WidgetStage({ title, children }: WidgetStageProps) {
  return (
    <div className="border-t pt-6 first:border-t-0 first:pt-0">
      <p className="mb-4 text-sm font-medium text-foreground">{title}</p>
      {children}
    </div>
  )
}
