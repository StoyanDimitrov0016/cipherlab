import { Histogram } from '@/shared/lesson/histogram'

interface AvalancheDistributionProps {
  readonly counts: readonly number[]
  readonly mean: number
  readonly totalBits: number
  readonly xLabels: readonly [string, string]
}

export function AvalancheDistribution({
  counts,
  mean,
  totalBits,
  xLabels,
}: AvalancheDistributionProps) {
  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">
        All {totalBits} possible single-bit flips of this message, each scored by how many output
        bits moved. Mean: <span className="font-medium text-foreground">{mean.toFixed(1)}</span> of
        256.
      </p>
      <Histogram
        counts={counts}
        label="Distribution of output bits changed over all single-bit input flips"
        xLabels={xLabels}
        tone="signal"
      />
    </div>
  )
}
