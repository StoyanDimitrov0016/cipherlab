import { z } from 'zod'
import { fromHex, toHex } from '@/shared/crypto/bytes'
import { md5 } from './md5'
import { sha256 } from '@/shared/crypto/sha256'

/** Hex with optional whitespace between bytes. */
export const hexInputSchema = z
  .string()
  .regex(/^\s*(?:[0-9a-fA-F]{2}\s*)+$/, 'Enter whole bytes as hex, e.g. d1 31 dd 02')

export const hexPairSchema = z.object({ a: hexInputSchema, b: hexInputSchema })

export type HexPair = z.infer<typeof hexPairSchema>

/** Only call with strings that already passed `hexInputSchema`. */
export function parseHexInput(input: string): Uint8Array {
  return fromHex(input.replace(/\s+/g, ''))
}

export function countDifferingBytes(a: Uint8Array, b: Uint8Array): number {
  const len = Math.max(a.length, b.length)
  let diff = 0
  for (let i = 0; i < len; i++) if (a[i] !== b[i]) diff++
  return diff
}

export interface HexAnalysis {
  readonly md5A: string
  readonly md5B: string
  readonly sha256A: string
  readonly sha256B: string
  readonly lengthA: number
  readonly lengthB: number
  readonly differingBytes: number
  readonly md5Collides: boolean
}

/** Hashes both inputs with MD5 and SHA-256. Only call with strings that passed `hexPairSchema`. */
export function analyseHexPair({ a, b }: HexPair): HexAnalysis {
  const bytesA = parseHexInput(a)
  const bytesB = parseHexInput(b)
  const md5A = toHex(md5(bytesA))
  const md5B = toHex(md5(bytesB))
  return {
    md5A,
    md5B,
    sha256A: toHex(sha256(bytesA)),
    sha256B: toHex(sha256(bytesB)),
    lengthA: bytesA.length,
    lengthB: bytesB.length,
    differingBytes: countDifferingBytes(bytesA, bytesB),
    md5Collides: md5A === md5B,
  }
}

/** Returns the hex with one bit of one byte flipped: the smallest edit that breaks a collision. */
export function withByteFlipped(input: string, byteIndex: number): string {
  const bytes = parseHexInput(input)
  bytes[byteIndex] ^= 0x01
  return toHex(bytes)
}
