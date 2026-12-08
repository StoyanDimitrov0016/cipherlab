import type { ReactNode } from 'react'
import { Label } from '@/shared/ui/label'

interface MessageFieldHeaderProps {
  readonly htmlFor: string
  readonly label: string
  readonly children?: ReactNode
}

/** The field label with its action (the dice) right beside it, not pushed to the far edge. */
export function MessageFieldHeader({ htmlFor, label, children }: MessageFieldHeaderProps) {
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor={htmlFor} className="text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  )
}
