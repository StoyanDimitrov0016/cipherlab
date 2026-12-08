import { Check, Equal, X } from 'lucide-react'
import type { HexAnalysis } from '../lib/hex-input'
import { Caption } from '@/shared/lesson/caption'
import { HexDiff } from '@/shared/lesson/hex-diff'

interface CollisionVerdictProps {
  /** `null` while an input is empty or not valid hex: the layout stays put, only the text changes. */
  readonly analysis: HexAnalysis | null
}

interface VerdictHeadlineProps {
  readonly analysis: HexAnalysis | null
}

function VerdictHeadline({ analysis }: VerdictHeadlineProps) {
  if (analysis === null) {
    return (
      <p className="flex items-start gap-2 text-muted-foreground">
        <X className="mt-1 size-5 shrink-0" />
        Fix the hex above (whole bytes, 0–9 and a–f) to compare the two inputs.
      </p>
    )
  }
  if (analysis.differingBytes === 0) {
    return (
      <p className="flex items-start gap-2">
        <Equal className="mt-1 size-5 shrink-0 text-muted-foreground" />
        Identical bytes in, so of course identical hashes. That is not a collision.
      </p>
    )
  }
  if (analysis.md5Collides) {
    return (
      <p className="flex items-start gap-2">
        <Check className="mt-1 size-5 shrink-0 text-signal" />
        <span>
          <span className="font-semibold text-signal">Collision.</span> The inputs differ in{' '}
          {analysis.differingBytes} byte{analysis.differingBytes === 1 ? '' : 's'}, yet MD5 gives
          both the same fingerprint.
        </span>
      </p>
    )
  }
  return (
    <p className="flex items-start gap-2">
      <X className="mt-1 size-5 shrink-0 text-muted-foreground" />
      Different inputs, different MD5. No collision, just like a good hash should behave.
    </p>
  )
}

const PLACEHOLDER = '·'.repeat(32)

export function CollisionVerdict({ analysis }: CollisionVerdictProps) {
  return (
    <div className="grid gap-5 border-t pt-5">
      <div className="min-h-14 text-lg font-medium">
        <VerdictHeadline analysis={analysis} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="grid gap-3">
          <Caption>MD5, message A ({analysis?.lengthA ?? '–'} bytes)</Caption>
          <HexDiff hex={analysis?.md5A ?? PLACEHOLDER} against={analysis?.md5B} />
          <Caption>MD5, message B ({analysis?.lengthB ?? '–'} bytes)</Caption>
          <HexDiff hex={analysis?.md5B ?? PLACEHOLDER} against={analysis?.md5A} />
        </div>
        <div className="grid gap-3">
          <Caption>SHA-256, message A</Caption>
          <HexDiff hex={analysis?.sha256A ?? PLACEHOLDER.repeat(2)} against={analysis?.sha256B} />
          <Caption>SHA-256, message B</Caption>
          <HexDiff hex={analysis?.sha256B ?? PLACEHOLDER.repeat(2)} against={analysis?.sha256A} />
        </div>
      </div>
    </div>
  )
}
