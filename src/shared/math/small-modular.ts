/** Number-sized modular helpers for the toy examples (everything fits in 53 bits). */

export function modN(a: number, n: number): number {
  return ((a % n) + n) % n
}

export function powMod(base: number, exponent: number, n: number): number {
  let result = 1
  let b = modN(base, n)
  let e = exponent
  while (e > 0) {
    if (e % 2 === 1) result = (result * b) % n
    b = (b * b) % n
    e = Math.floor(e / 2)
  }
  return result
}

export function gcdN(a: number, b: number): number {
  return b === 0 ? a : gcdN(b, a % b)
}

/** n × n table of (row × column) mod n. */
export function multiplicationTable(n: number): number[][] {
  return Array.from({ length: n }, (_unused, row) =>
    Array.from({ length: n }, (_cell, col) => (row * col) % n),
  )
}

/** Numbers 1 … n−1 that have a multiplicative inverse modulo n: exactly those coprime to n. */
export function invertibleNumbers(n: number): number[] {
  return Array.from({ length: n - 1 }, (_, i) => i + 1).filter((a) => gcdN(a, n) === 1)
}

export function isPrimeN(n: number): boolean {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false
  return n > 1
}

/** g¹, g², … , g^(p−1) mod p. */
export function powersOf(g: number, p: number): number[] {
  return Array.from({ length: p - 1 }, (_, i) => powMod(g, i + 1, p))
}

/** How many distinct values the powers of g visit before repeating (its order). */
export function multiplicativeOrder(g: number, p: number): number {
  let value = g % p
  let order = 1
  while (value !== 1) {
    value = (value * g) % p
    order++
  }
  return order
}

/** The smallest x ≥ 1 with g^x ≡ y (mod p), found by trying them all; `null` if y is unreachable. */
export function discreteLogByTrial(g: number, y: number, p: number): number | null {
  let value = 1
  for (let x = 1; x < p; x++) {
    value = (value * g) % p
    if (value === y) return x
  }
  return null
}

/** Primes small enough for the interactive toy examples. */
export const SMALL_PRIMES: readonly number[] = [
  11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97,
]
