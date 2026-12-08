import { bytesToBigInt } from '@/shared/crypto/bytes'

export const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'

/** Base58: base 58 with the look-alike characters 0, O, I and l removed. */
export function base58Encode(bytes: Uint8Array): string {
  let n = bytesToBigInt(bytes)
  let out = ''
  while (n > 0n) {
    out = BASE58_ALPHABET[Number(n % 58n)] + out
    n /= 58n
  }
  const leadingZeros = bytes.findIndex((b) => b !== 0)
  return '1'.repeat(leadingZeros === -1 ? bytes.length : leadingZeros) + out
}

/** Returns `null` when the text contains a character outside the alphabet. */
export function base58Decode(text: string): Uint8Array | null {
  let n = 0n
  for (const ch of text) {
    const digit = BASE58_ALPHABET.indexOf(ch)
    if (digit === -1) return null
    n = n * 58n + BigInt(digit)
  }
  const bytes: number[] = []
  while (n > 0n) {
    bytes.unshift(Number(n & 0xffn))
    n >>= 8n
  }
  const leadingOnes = text.length - text.replace(/^1+/, '').length
  return Uint8Array.from([...Array.from({ length: leadingOnes }, () => 0), ...bytes])
}
