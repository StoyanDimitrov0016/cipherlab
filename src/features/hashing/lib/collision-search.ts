import { utf8 } from '@/shared/crypto/bytes'
import { sha256Truncated } from '@/shared/crypto/sha256'

export interface CollisionResult {
  readonly first: string
  readonly second: string
  /** The shared truncated hash. */
  readonly shared: number
  readonly attempts: number
}

/** Expected attempts before a collision on an n-bit hash (birthday bound, ≈ 1.25·√2ⁿ). */
export function expectedAttempts(bits: number): number {
  return Math.round(1.25 * Math.sqrt(2 ** bits))
}

/** Hashes `try-0, try-1, …` truncated to `bits` bits until two of them match. */
export function findCollision(bits: number): CollisionResult {
  const seen = new Map<number, number>()
  for (let i = 0; ; i++) {
    const h = sha256Truncated(utf8(`try-${i}`), bits)
    const earlier = seen.get(h)
    if (earlier !== undefined) {
      return { first: `try-${earlier}`, second: `try-${i}`, shared: h, attempts: i + 1 }
    }
    seen.set(h, i)
  }
}
