import type { ReactNode } from 'react'
import { Slider } from '@/shared/ui/slider'

interface LabeledSliderProps {
  readonly id: string
  /** The sentence above the slider; put the current value in it, e.g. "Keep <b>20</b> bits". */
  readonly label: ReactNode
  readonly min: number
  readonly max: number
  readonly step?: number
  readonly value: number
  readonly onChange: (value: number) => void
  /** Fires once on release: for work too heavy to redo on every pixel of dragging. */
  readonly onCommit?: (value: number) => void
}

export function LabeledSlider({
  id,
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  onCommit,
}: LabeledSliderProps) {
  return (
    <div>
      <p id={`${id}-label`} className="text-sm text-muted-foreground">
        {label}
      </p>
      <Slider
        id={id}
        thumbLabelledBy={`${id}-label`}
        className="mt-3"
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        onValueCommit={onCommit ? ([v]) => onCommit(v) : undefined}
      />
    </div>
  )
}
