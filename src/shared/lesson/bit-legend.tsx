import { cn } from 'cn'

interface BitLegendProps {
  /** Also explain the amber "changed" colour, for before/after comparisons. */
  readonly showChanged?: boolean
}

interface SwatchProps {
  readonly className: string
  readonly label: string
}

function Swatch({ className, label }: SwatchProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden className={cn('size-3 rounded-[3px]', className)} />
      {label}
    </span>
  )
}

/** Key for the bit grids: what an empty square, a teal square and an amber square mean. */
export function BitLegend({ showChanged = false }: BitLegendProps) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
      <Swatch className="bg-bit-off ring-1 ring-border" label="empty = 0" />
      <Swatch className="bg-primary" label="teal = 1" />
      {showChanged && <Swatch className="bg-signal" label="amber = flipped" />}
    </p>
  )
}
