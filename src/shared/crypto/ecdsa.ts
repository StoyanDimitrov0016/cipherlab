import { bigIntToBytes, bytesToBigInt, concatBytes } from './bytes'
import { type AffinePoint, add, multiply } from './elliptic-curve'
import { hmacSha256 } from './hmac'
import { mod, modInverse } from '@/shared/math/modular'
import { SECP256K1, SECP256K1_G, SECP256K1_ORDER } from './secp256k1'
import { sha256 } from './sha256'

const N = SECP256K1_ORDER

export interface Signature {
  readonly r: bigint
  readonly s: bigint
}

/** The number a message is signed as: its SHA-256 digest read as an integer. */
export function messageNumber(message: Uint8Array): bigint {
  return bytesToBigInt(sha256(message))
}

/**
 * The deterministic nonce of RFC 6979: HMAC-SHA256 used as a random bit generator, seeded by
 * the private key and the message. Same inputs, same k; different message, unrelated k.
 */
export function deterministicNonce(d: bigint, z: bigint): bigint {
  const x = bigIntToBytes(d, 32)
  const h1 = bigIntToBytes(mod(z, N), 32)
  let v: Uint8Array = new Uint8Array(32).fill(0x01)
  let k: Uint8Array = new Uint8Array(32)
  k = hmacSha256(k, concatBytes(v, Uint8Array.of(0x00), x, h1))
  v = hmacSha256(k, v)
  k = hmacSha256(k, concatBytes(v, Uint8Array.of(0x01), x, h1))
  v = hmacSha256(k, v)
  for (;;) {
    v = hmacSha256(k, v)
    const candidate = bytesToBigInt(v)
    if (candidate >= 1n && candidate < N) return candidate
    k = hmacSha256(k, concatBytes(v, Uint8Array.of(0x00)))
    v = hmacSha256(k, v)
  }
}

export interface SigningWorking {
  /** The one-time point k·G. Its x coordinate becomes r. */
  readonly nonce: AffinePoint
  readonly signature: Signature
}

/** ECDSA signing with a chosen nonce k, so the nonce-reuse failure can be shown. */
export function signWithNonce(d: bigint, z: bigint, k: bigint): SigningWorking {
  const nonce = multiply(SECP256K1, k, SECP256K1_G)
  if (nonce === null) throw new Error('nonce out of range')
  const r = mod(nonce.x, N)
  const rawS = mod(modInverse(k, N) * (z + r * d), N)
  // Of the two valid values s and n−s, publish the smaller one (as Bitcoin requires).
  const s = rawS > N / 2n ? N - rawS : rawS
  return { nonce, signature: { r, s } }
}

export function sign(d: bigint, z: bigint): SigningWorking {
  return signWithNonce(d, z, deterministicNonce(d, z))
}

export interface VerifyWorking {
  readonly sInverse: bigint
  readonly u1: bigint
  readonly u2: bigint
  /** u1·G + u2·Q. For a genuine signature this is exactly the signer's nonce point. */
  readonly point: AffinePoint | null
  readonly valid: boolean
}

export function verifyWithWorking(
  publicKey: AffinePoint,
  z: bigint,
  { r, s }: Signature,
): VerifyWorking {
  const inRange = r >= 1n && r < N && s >= 1n && s < N
  const sInverse = inRange ? modInverse(s, N) : 0n
  const u1 = mod(z * sInverse, N)
  const u2 = mod(r * sInverse, N)
  const point = inRange
    ? add(SECP256K1, multiply(SECP256K1, u1, SECP256K1_G), multiply(SECP256K1, u2, publicKey))
    : null
  return { sInverse, u1, u2, point, valid: point !== null && mod(point.x, N) === r }
}

export interface RecoveredKey {
  readonly nonce: bigint
  readonly privateKey: bigint
}

/**
 * Two signatures that share a nonce share r. Subtracting their s equations isolates k, and
 * then d falls out of either one. Because s may have been flipped to n−s, try each sign
 * combination and keep the key that really matches the public key.
 */
export function recoverFromReusedNonce(
  publicKeyPoint: AffinePoint,
  first: { readonly z: bigint; readonly signature: Signature },
  second: { readonly z: bigint; readonly signature: Signature },
): RecoveredKey | null {
  const { r } = first.signature
  for (const flip1 of [false, true]) {
    for (const flip2 of [false, true]) {
      const s1 = flip1 ? N - first.signature.s : first.signature.s
      const s2 = flip2 ? N - second.signature.s : second.signature.s
      if (s1 === s2) continue
      const nonce = mod((first.z - second.z) * modInverse(s1 - s2, N), N)
      const privateKey = mod((s1 * nonce - first.z) * modInverse(r, N), N)
      const derived = multiply(SECP256K1, privateKey, SECP256K1_G)
      if (derived !== null && derived.x === publicKeyPoint.x && derived.y === publicKeyPoint.y) {
        return { nonce, privateKey }
      }
    }
  }
  return null
}
