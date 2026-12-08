import { integerCbrt, integerSqrt } from '@/shared/math/modular'
import { bigIntToBytes, bytesToBigInt } from './bytes'

const MASK = (1n << 64n) - 1n

function firstPrimes(count: number): bigint[] {
  const primes: bigint[] = []
  for (let n = 2n; primes.length < count; n++) {
    if (primes.every((p) => n % p !== 0n)) primes.push(n)
  }
  return primes
}

const PRIMES = firstPrimes(80)

/** Same "nothing up my sleeve" idea as SHA-256, with 64 bits of the fractional part. */
const INITIAL = PRIMES.slice(0, 8).map((p) => integerSqrt(p << 128n) & MASK)
const CONSTANTS = PRIMES.map((p) => integerCbrt(p << 192n) & MASK)

function rotr(x: bigint, n: bigint): bigint {
  return ((x >> n) | (x << (64n - n))) & MASK
}

/** SHA-512 over bytes. 64-bit words, 80 rounds, 128-byte blocks. */
export function sha512(message: Uint8Array): Uint8Array {
  const zeroBytes = (128 - ((message.length + 17) % 128)) % 128
  const padded = new Uint8Array(message.length + 1 + zeroBytes + 16)
  padded.set(message)
  padded[message.length] = 0x80
  padded.set(bigIntToBytes(BigInt(message.length) * 8n, 16), padded.length - 16)

  const h = [...INITIAL]
  for (let offset = 0; offset < padded.length; offset += 128) {
    const w: bigint[] = []
    for (let t = 0; t < 16; t++)
      w.push(bytesToBigInt(padded.subarray(offset + t * 8, offset + t * 8 + 8)))
    for (let t = 16; t < 80; t++) {
      const s0 = rotr(w[t - 15], 1n) ^ rotr(w[t - 15], 8n) ^ (w[t - 15] >> 7n)
      const s1 = rotr(w[t - 2], 19n) ^ rotr(w[t - 2], 61n) ^ (w[t - 2] >> 6n)
      w.push((w[t - 16] + s0 + w[t - 7] + s1) & MASK)
    }
    let [a, b, c, d, e, f, g, hh] = h
    for (let t = 0; t < 80; t++) {
      const big1 = rotr(e, 14n) ^ rotr(e, 18n) ^ rotr(e, 41n)
      const choose = (e & f) ^ (~e & MASK & g)
      const temp1 = (hh + big1 + choose + CONSTANTS[t] + w[t]) & MASK
      const big0 = rotr(a, 28n) ^ rotr(a, 34n) ^ rotr(a, 39n)
      const majority = (a & b) ^ (a & c) ^ (b & c)
      const temp2 = (big0 + majority) & MASK
      hh = g
      g = f
      f = e
      e = (d + temp1) & MASK
      d = c
      c = b
      b = a
      a = (temp1 + temp2) & MASK
    }
    const next = [a, b, c, d, e, f, g, hh]
    for (let i = 0; i < 8; i++) h[i] = (h[i] + next[i]) & MASK
  }
  const out = new Uint8Array(64)
  h.forEach((word, i) => out.set(bigIntToBytes(word, 8), i * 8))
  return out
}
