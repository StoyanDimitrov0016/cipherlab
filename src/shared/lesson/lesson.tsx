import type { ReactNode } from 'react'

interface LessonProps {
  readonly children: ReactNode
}

/** Running prose. Typography plugin does the rhythm; we only retune colours and inline code. */
export function Lesson({ children }: LessonProps) {
  return (
    <div className="prose prose-invert mt-5 max-w-[66ch] prose-p:leading-7 prose-p:text-foreground/85 prose-strong:font-semibold prose-strong:text-foreground prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-code:font-normal prose-code:text-primary prose-code:before:content-none prose-code:after:content-none">
      {children}
    </div>
  )
}
