import { hammingDistance } from '@/shared/crypto/bytes'
import { sha256 } from '@/shared/crypto/sha256'

/** Returns a copy of `bytes` with one bit flipped (bit 0 is the top bit of byte 0). */
export function flipBit(bytes: Uint8Array, bit: number): Uint8Array {
  const copy = Uint8Array.from(bytes)
  copy[bit >> 3] ^= 0x80 >> (bit & 7)
  return copy
}

export interface FlipDistribution {
  /** counts[d] = how many single-bit flips changed exactly d output bits. */
  readonly counts: readonly number[]
  readonly mean: number
}

/** Flips every bit of the message in turn and records how far the SHA-256 digest moved. */
export function flipDistribution(message: Uint8Array): FlipDistribution {
  const counts = Array.from({ length: 257 }, () => 0)
  const base = sha256(message)
  const totalBits = message.length * 8
  let sum = 0
  for (let i = 0; i < totalBits; i++) {
    const d = hammingDistance(base, sha256(flipBit(message, i)))
    counts[d]++
    sum += d
  }
  return { counts, mean: totalBits === 0 ? 0 : sum / totalBits }
}

/** Inclusive slice of a histogram, so the bell shape fills the chart. */
export function histogramWindow(counts: readonly number[], from: number, to: number): number[] {
  return counts.slice(from, to + 1)
}
