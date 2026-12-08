import { z } from 'zod'
import { utf8 } from '@/shared/crypto/bytes'
import { sha256 } from '@/shared/crypto/sha256'

export const hashFlavourSchema = z.enum(['sha256', 'checksum'])

export type HashFlavour = z.infer<typeof hashFlavourSchema>

/** A deliberately bad "hash": add up the bytes. Used to show what an uneven hash looks like. */
export function naiveChecksum(bytes: Uint8Array): number {
  let sum = 0
  for (const b of bytes) sum += b
  return sum & 0xff
}

function firstByte(flavour: HashFlavour, bytes: Uint8Array): number {
  return flavour === 'sha256' ? sha256(bytes)[0] : naiveChecksum(bytes)
}

/** Hashes `item-0 … item-(n-1)` and counts how many land in each of `buckets` equal slices of 0..255. */
export function bucketSequentialInputs(
  flavour: HashFlavour,
  samples: number,
  buckets: number,
): number[] {
  const counts = Array.from({ length: buckets }, () => 0)
  const width = 256 / buckets
  for (let i = 0; i < samples; i++) {
    counts[Math.floor(firstByte(flavour, utf8(`item-${i}`)) / width)]++
  }
  return counts
}
