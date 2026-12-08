/**
 * SHA-256, written to be read.
 *
 * Besides the digest it can record every intermediate value (padding, message
 * schedule, all 64 rounds of every block) so the UI can replay the algorithm.
 */

const TWO_32 = 2 ** 32

/** First 32 bits of the fractional part of a number. */
function fractionBits(x: number): number {
  return Math.floor((x - Math.floor(x)) * TWO_32) >>> 0
}

function firstPrimes(count: number): number[] {
  const primes: number[] = []
  for (let n = 2; primes.length < count; n++) {
    if (primes.every((p) => n % p !== 0)) primes.push(n)
  }
  return primes
}

const PRIMES = firstPrimes(64)

/** "Nothing up my sleeve" constants: derived from public maths, not chosen. */
export const INITIAL_HASH: Uint32Array = Uint32Array.from(PRIMES.slice(0, 8), (p) =>
  fractionBits(Math.sqrt(p)),
)
export const ROUND_CONSTANTS: Uint32Array = Uint32Array.from(PRIMES, (p) =>
  fractionBits(Math.cbrt(p)),
)

export const REGISTER_NAMES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const

function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n))
}
function bigSigma0(x: number): number {
  return rotr(x, 2) ^ rotr(x, 13) ^ rotr(x, 22)
}
function bigSigma1(x: number): number {
  return rotr(x, 6) ^ rotr(x, 11) ^ rotr(x, 25)
}
function smallSigma0(x: number): number {
  return rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)
}
function smallSigma1(x: number): number {
  return rotr(x, 17) ^ rotr(x, 19) ^ (x >>> 10)
}
function choose(e: number, f: number, g: number): number {
  return (e & f) ^ (~e & g)
}
function majority(a: number, b: number, c: number): number {
  return (a & b) ^ (a & c) ^ (b & c)
}

export interface RoundTrace {
  /** Round number, 0..63. */
  readonly t: number
  /** The schedule word W[t] mixed in this round. */
  readonly w: number
  /** The round constant K[t] mixed in this round. */
  readonly k: number
  readonly temp1: number
  readonly temp2: number
  /** Registers a..h after this round. */
  readonly registers: readonly number[]
}

export interface BlockTrace {
  readonly index: number
  /** The 16 words that are literally the message (big-endian). */
  readonly message: readonly number[]
  /** All 64 schedule words: 16 message words, then 48 derived ones. */
  readonly schedule: readonly number[]
  /** Chaining value going into this block. */
  readonly before: readonly number[]
  readonly rounds: readonly RoundTrace[]
  /** Chaining value coming out of this block. */
  readonly after: readonly number[]
}

export interface PaddingInfo {
  readonly messageLength: number
  readonly zeroBytes: number
  readonly lengthBits: bigint
}

export interface Sha256Trace {
  readonly padded: Uint8Array
  readonly padding: PaddingInfo
  readonly blocks: readonly BlockTrace[]
  readonly digest: Uint8Array
}

export function pad(message: Uint8Array): { padded: Uint8Array; info: PaddingInfo } {
  const zeroBytes = (64 - ((message.length + 9) % 64)) % 64
  const padded = new Uint8Array(message.length + 1 + zeroBytes + 8)
  padded.set(message)
  padded[message.length] = 0x80
  const lengthBits = BigInt(message.length) * 8n
  new DataView(padded.buffer).setBigUint64(padded.length - 8, lengthBits, false)
  return { padded, info: { messageLength: message.length, zeroBytes, lengthBits } }
}

function expandSchedule(view: DataView, offset: number, w: Uint32Array): void {
  for (let t = 0; t < 16; t++) w[t] = view.getUint32(offset + t * 4, false)
  for (let t = 16; t < 64; t++) {
    w[t] = (smallSigma1(w[t - 2]) + w[t - 7] + smallSigma0(w[t - 15]) + w[t - 16]) >>> 0
  }
}

/** Runs the 64 rounds, updating `h` in place. `onRound` is only used for tracing. */
function compress(h: Uint32Array, w: Uint32Array, onRound?: (round: RoundTrace) => void): void {
  let [a, b, c, d, e, f, g, hh] = h
  for (let t = 0; t < 64; t++) {
    const temp1 = (hh + bigSigma1(e) + choose(e, f, g) + ROUND_CONSTANTS[t] + w[t]) >>> 0
    const temp2 = (bigSigma0(a) + majority(a, b, c)) >>> 0
    hh = g
    g = f
    f = e
    e = (d + temp1) >>> 0
    d = c
    c = b
    b = a
    a = (temp1 + temp2) >>> 0
    onRound?.({
      t,
      w: w[t],
      k: ROUND_CONSTANTS[t],
      temp1,
      temp2,
      registers: [a, b, c, d, e, f, g, hh],
    })
  }
  h[0] = (h[0] + a) >>> 0
  h[1] = (h[1] + b) >>> 0
  h[2] = (h[2] + c) >>> 0
  h[3] = (h[3] + d) >>> 0
  h[4] = (h[4] + e) >>> 0
  h[5] = (h[5] + f) >>> 0
  h[6] = (h[6] + g) >>> 0
  h[7] = (h[7] + hh) >>> 0
}

function digestOf(h: Uint32Array): Uint8Array {
  const out = new Uint8Array(32)
  const view = new DataView(out.buffer)
  h.forEach((v, i) => view.setUint32(i * 4, v, false))
  return out
}

export function sha256(message: Uint8Array): Uint8Array {
  const { padded } = pad(message)
  const view = new DataView(padded.buffer)
  const h = Uint32Array.from(INITIAL_HASH)
  const w = new Uint32Array(64)
  for (let offset = 0; offset < padded.length; offset += 64) {
    expandSchedule(view, offset, w)
    compress(h, w)
  }
  return digestOf(h)
}

export function sha256Trace(message: Uint8Array): Sha256Trace {
  const { padded, info } = pad(message)
  const view = new DataView(padded.buffer)
  const h = Uint32Array.from(INITIAL_HASH)
  const blocks: BlockTrace[] = []
  for (let offset = 0; offset < padded.length; offset += 64) {
    const w = new Uint32Array(64)
    expandSchedule(view, offset, w)
    const before = Array.from(h)
    const rounds: RoundTrace[] = []
    compress(h, w, (r) => rounds.push(r))
    blocks.push({
      index: offset / 64,
      message: Array.from(w.subarray(0, 16)),
      schedule: Array.from(w),
      before,
      rounds,
      after: Array.from(h),
    })
  }
  return { padded, padding: info, blocks, digest: digestOf(h) }
}

/** The first `bits` bits (1..32) of the SHA-256 digest, as a number. Toy hash for collision hunting. */
export function sha256Truncated(message: Uint8Array, bits: number): number {
  const digest = sha256(message)
  const first32 = new DataView(digest.buffer).getUint32(0, false)
  return bits >= 32 ? first32 : first32 >>> (32 - bits)
}
