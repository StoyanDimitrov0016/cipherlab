import type { AvalanchePair } from '../hooks/use-avalanche'
import { BitGrid } from '@/shared/lesson/bit-grid'
import { BitLegend } from '@/shared/lesson/bit-legend'
import { Caption } from '@/shared/lesson/caption'
import { HexDiff } from '@/shared/lesson/hex-diff'

interface AvalancheDigestsProps {
  readonly pair: AvalanchePair
}

export function AvalancheDigests({ pair }: AvalancheDigestsProps) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Caption>Original</Caption>
          <div className="mt-2">
            <HexDiff hex={pair.beforeHex} />
          </div>
          <div className="mt-3">
            <BitGrid bytes={pair.before} label="Original digest bits" />
          </div>
        </div>
        <div>
          <Caption>One input bit different</Caption>
          <div className="mt-2">
            <HexDiff hex={pair.afterHex} against={pair.beforeHex} />
          </div>
          <div className="mt-3">
            <BitGrid
              bytes={pair.after}
              reference={pair.before}
              label="Flipped digest bits, changes in amber"
            />
          </div>
        </div>
      </div>
      <BitLegend showChanged />
    </div>
  )
}
