import { toHex } from './bytes'

export interface Charset {
  readonly id: string
  readonly label: string
  readonly size: number
}

export const CHARSETS: readonly Charset[] = [
  { id: 'digits', label: '0–9', size: 10 },
  { id: 'lower', label: 'a–z', size: 26 },
  { id: 'upper', label: 'A–Z', size: 26 },
  { id: 'symbols', label: '!@#…', size: 32 },
]

export interface Attacker {
  readonly id: string
  readonly label: string
  readonly guessesPerSecond: number
}

export const ATTACKERS: readonly Attacker[] = [
  { id: 'online', label: 'Website login (10/s)', guessesPerSecond: 10 },
  { id: 'laptop', label: 'Laptop (10⁶/s)', guessesPerSecond: 1e6 },
  { id: 'gpus', label: 'GPU farm (10¹¹/s)', guessesPerSecond: 1e11 },
  { id: 'nation', label: 'All the world’s computers (10¹⁸/s)', guessesPerSecond: 1e18 },
]

export function poolSize(selectedIds: readonly string[]): number {
  return CHARSETS.filter((c) => selectedIds.includes(c.id)).reduce((sum, c) => sum + c.size, 0)
}

/** Bits of entropy of a password made of `length` independent random picks from the pool. */
export function entropyBits(pool: number, length: number): number {
  return pool <= 1 ? 0 : length * Math.log2(pool)
}

/** On average an attacker finds the secret after trying half of all possibilities. */
export function averageSecondsToGuess(bits: number, guessesPerSecond: number): number {
  return 2 ** (bits - 1) / guessesPerSecond
}

const AGE_OF_UNIVERSE_SECONDS = 4.35e17

const UNITS: readonly (readonly [string, number])[] = [
  ['second', 1],
  ['minute', 60],
  ['hour', 3600],
  ['day', 86400],
  ['year', 31_557_600],
]

export function describeDuration(seconds: number): string {
  if (seconds < 1) return 'less than a second'
  if (seconds > AGE_OF_UNIVERSE_SECONDS) {
    return `${(seconds / AGE_OF_UNIVERSE_SECONDS).toPrecision(2)} × the age of the universe`
  }
  const [name, size] = UNITS.toReversed().find(([, s]) => seconds >= s) ?? UNITS[0]
  const amount = seconds / size
  const text =
    amount >= 1e6
      ? amount.toExponential(1).replace('e+', ' × 10^')
      : Math.round(amount).toLocaleString()
  return `${text} ${name}${Math.round(amount) === 1 ? '' : 's'}`
}

/** A small, fast, *predictable* generator: the kind of thing that must never make a key. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}

/** A "128-bit key" that is really only as strong as the seed it grew from. */
export function weakKeyFromSeed(seed: number): string {
  const next = mulberry32(seed)
  const bytes = Uint8Array.from({ length: 16 }, () => Math.floor(next() * 256))
  return toHex(bytes)
}

export interface CrackResult {
  readonly seed: number | null
  readonly tries: number
  readonly milliseconds: number
}

/** The attack: try every possible seed and see which one reproduces the key. */
export function crackWeakKey(target: string, seedBits: number): CrackResult {
  const started = performance.now()
  for (let seed = 0; seed < 2 ** seedBits; seed++) {
    if (weakKeyFromSeed(seed) === target) {
      return { seed, tries: seed + 1, milliseconds: performance.now() - started }
    }
  }
  return { seed: null, tries: 2 ** seedBits, milliseconds: performance.now() - started }
}
