import { type AffinePoint, add } from '@/shared/crypto/elliptic-curve'
import { SECP256K1, SECP256K1_G, publicKey } from '@/shared/crypto/secp256k1'

export interface BruteForceResult {
  readonly target: AffinePoint
  readonly found: bigint
  readonly tries: number
  readonly milliseconds: number
}

/**
 * The only general attack on a public key: compute G, 2G, 3G … until one equals the target.
 * `secret` is used only to make the target; the search never looks at it.
 */
export function bruteForcePrivateKey(secret: bigint): BruteForceResult {
  const target = publicKey(secret)
  const started = performance.now()
  let running: AffinePoint | null = SECP256K1_G
  let tries = 1
  while (running !== null && (running.x !== target.x || running.y !== target.y)) {
    running = add(SECP256K1, running, SECP256K1_G)
    tries++
  }
  return { target, found: BigInt(tries), tries, milliseconds: performance.now() - started }
}

/** A secret with exactly `bits` bits (top bit set), from a random word in [0, 1) that the caller supplies (a demo, not a key generator). */
export function randomSecretOfBits(bits: number, randomWord: number): bigint {
  const span = 2 ** (bits - 1)
  return BigInt(span + Math.floor(randomWord * span))
}
