/** The non-negative remainder of a / m (JavaScript's % can be negative). */
export function mod(a: bigint, m: bigint): bigint {
  const r = a % m
  return r >= 0n ? r : r + m
}

export function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a
  let y = b < 0n ? -b : b
  while (y !== 0n) [x, y] = [y, x % y]
  return x
}

export interface InverseStep {
  readonly quotient: bigint
  readonly remainder: bigint
  readonly coefficient: bigint
}

export interface InverseResult {
  /** `null` when gcd(a, m) is not 1: no inverse exists. */
  readonly inverse: bigint | null
  readonly gcd: bigint
  /** The rows of the extended Euclidean algorithm, for showing the working. */
  readonly steps: readonly InverseStep[]
}

/** Extended Euclid: finds x with a·x ≡ 1 (mod m), keeping the working. */
export function modInverseTrace(a: bigint, m: bigint): InverseResult {
  let [oldR, r] = [mod(a, m), m]
  let [oldS, s] = [1n, 0n]
  const steps: InverseStep[] = []
  while (r !== 0n) {
    const quotient = oldR / r
    ;[oldR, r] = [r, oldR - quotient * r]
    ;[oldS, s] = [s, oldS - quotient * s]
    steps.push({ quotient, remainder: r, coefficient: s })
  }
  return { inverse: oldR === 1n ? mod(oldS, m) : null, gcd: oldR, steps }
}

/** The inverse of a modulo a prime or coprime modulus; callers guarantee it exists. */
export function modInverse(a: bigint, m: bigint): bigint {
  let [oldR, r] = [mod(a, m), m]
  let [oldS, s] = [1n, 0n]
  while (r !== 0n) {
    const q = oldR / r
    ;[oldR, r] = [r, oldR - q * r]
    ;[oldS, s] = [s, oldS - q * s]
  }
  return mod(oldS, m)
}

/** Largest integer r with r² ≤ n. */
export function integerSqrt(n: bigint): bigint {
  if (n < 2n) return n
  let x = n
  let y = (x + 1n) / 2n
  while (y < x) {
    x = y
    y = (x + n / x) / 2n
  }
  return x
}

/** Largest integer r with r³ ≤ n. */
export function integerCbrt(n: bigint): bigint {
  if (n < 2n) return n
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 3) + 1)
  for (;;) {
    const y = (2n * x + n / (x * x)) / 3n
    if (y >= x) return x
    x = y
  }
}
