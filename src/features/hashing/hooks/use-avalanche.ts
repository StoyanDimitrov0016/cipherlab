import { useState } from 'react'
import { flipBit, flipDistribution, histogramWindow } from '../lib/bit-flip'
import { hammingDistance, toHex, utf8 } from '@/shared/crypto/bytes'
import { sha256 } from '@/shared/crypto/sha256'

interface UseAvalancheOptions {
  readonly initialText: string
}

/** The chart only shows this band of the 0..256 range; everything outside is vanishingly rare. */
const WINDOW_FROM = 88
const WINDOW_TO = 168

export function useAvalanche({ initialText }: UseAvalancheOptions) {
  const [text, setText] = useState(initialText)
  const [bit, setBit] = useState(0)

  const original = utf8(text)
  const totalBits = original.length * 8
  const chosenBit = Math.min(bit, Math.max(0, totalBits - 1))

  const flipped = flipBit(original, chosenBit)
  const before = sha256(original)
  const after = sha256(flipped)
  const pair =
    original.length === 0
      ? null
      : {
          before,
          after,
          beforeHex: toHex(before),
          afterHex: toHex(after),
          original,
          flipped,
          changedBits: hammingDistance(before, after),
        }

  const { counts, mean } = flipDistribution(original)

  return {
    text,
    setText,
    setBit,
    chosenBit,
    totalBits,
    pair,
    distribution: { counts: histogramWindow(counts, WINDOW_FROM, WINDOW_TO), mean },
    windowLabels: [`${WINDOW_FROM} bits`, `${WINDOW_TO} bits`] as const,
  }
}

export type AvalanchePair = NonNullable<ReturnType<typeof useAvalanche>['pair']>
