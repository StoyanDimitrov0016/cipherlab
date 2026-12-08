import { barY, defineChart, ruleY } from '@tanstack/charts'
import { Chart } from '@tanstack/charts/react'
import { scaleBand } from '@tanstack/charts/scales/band'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { tooltip } from '@tanstack/charts/tooltip'

interface HistogramProps {
  readonly counts: readonly number[]
  readonly label: string
  /** Dashed line at this height, e.g. the perfectly even expectation. */
  readonly expected?: number
  /** Names for the first and last bar, shown under the axis. */
  readonly xLabels?: readonly [string, string]
  readonly tone?: 'on' | 'signal'
}

const CHART_HEIGHT = 220
const SERVER_WIDTH = 960

/** A bar chart of bin counts, drawn with TanStack Charts. Colours come from our CSS variables. */
export function Histogram({ counts, label, expected, xLabels, tone = 'on' }: HistogramProps) {
  const rows = counts.map((count, bin) => ({ bin, count }))
  const lastBin = rows.length - 1
  const fill = tone === 'on' ? 'var(--primary)' : 'var(--signal)'

  const definition = defineChart({
    marks: [
      barY(rows, { x: 'bin', y: 'count', fill }),
      ...(expected === undefined
        ? []
        : [ruleY([expected], { strokeDasharray: '4 4', strokeOpacity: 0.6 })]),
    ],
    scales: {
      x: {
        scale: () => scaleBand().padding(0.12),
        axis: {
          ticks: {
            values: [0, lastBin],
            format: (bin) => (xLabels ? xLabels[bin === 0 ? 0 : 1] : String(bin)),
          },
        },
      },
      y: { scale: scaleLinear, nice: true, grid: { strokeOpacity: 0.12 } },
    },
    tooltip,
  })

  return (
    <Chart
      definition={definition}
      height={CHART_HEIGHT}
      initialWidth={SERVER_WIDTH}
      ariaLabel={label}
    />
  )
}
