import { defineChart, dot, lineY } from '@tanstack/charts'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { smoothCurveInSquare } from '../lib/toy-curve'

export type DotKind = 'point' | 'first' | 'second' | 'result' | 'trail'

export interface PlotDot {
  readonly x: number
  readonly y: number
  readonly kind: DotKind
}

interface PointPlotProps {
  /** The modulus: the plot is the square 0 … p−1 in both directions. */
  readonly p: number
  readonly dots: readonly PlotDot[]
  readonly showCurve: boolean
  readonly showDots: boolean
  readonly label: string
  readonly onSelect?: (x: number, y: number) => void
}

const KINDS: readonly DotKind[] = ['point', 'trail', 'first', 'second', 'result']

const STYLE: Record<DotKind, { fill: string; r: number }> = {
  point: { fill: 'var(--muted-foreground)', r: 3 },
  trail: { fill: 'var(--primary)', r: 3.5 },
  first: { fill: 'var(--primary)', r: 7 },
  second: { fill: 'var(--primary)', r: 7 },
  result: { fill: 'var(--signal)', r: 7 },
}

/** The points of a toy curve (and optionally its smooth curve) in a square plot. */
export function PointPlot({ p, dots, showCurve, showDots, label, onSelect }: PointPlotProps) {
  const { upper, lower } = smoothCurveInSquare(p)
  const visible = showDots ? dots : dots.filter((d) => d.kind !== 'point')
  const definition = defineChart({
    marks: [
      ...(showCurve
        ? [
            lineY(upper, { x: 'x', y: 'y', stroke: 'var(--signal)', strokeWidth: 1.5 }),
            lineY(lower, { x: 'x', y: 'y', stroke: 'var(--signal)', strokeWidth: 1.5 }),
          ]
        : []),
      ...KINDS.map((kind) =>
        dot(
          visible.filter((d) => d.kind === kind),
          { x: 'x', y: 'y', fill: STYLE[kind].fill, r: STYLE[kind].r },
        ),
      ),
    ],
    scales: {
      x: { scale: scaleLinear().domain([-1, p]), grid: { strokeOpacity: 0.08 } },
      y: { scale: scaleLinear().domain([-1, p]), grid: { strokeOpacity: 0.08 } },
    },
  })
  return (
    <div className="mx-auto w-full max-w-[560px]">
      <Chart
        definition={definition}
        aspectRatio={1}
        initialWidth={560}
        ariaLabel={label}
        onSelect={(point) => {
          if (point && onSelect) onSelect(point.datum.x, point.datum.y)
        }}
      />
    </div>
  )
}
