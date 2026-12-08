import { bytesToBigInt } from './bytes'
import { SECP256K1_ORDER } from './secp256k1'

/** Bytes from the operating system's cryptographic generator (the same source TLS keys use). */
export function randomBytes(length: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(length))
}

/** A random private key as 64 hex digits, the form the key fields show. */
export function randomPrivateKeyHex(): string {
  return randomPrivateKey().toString(16).padStart(64, '0')
}

/** A uniformly random private key: redrawn in the astronomically unlikely out-of-range case. */
export function randomPrivateKey(): bigint {
  for (;;) {
    const candidate = bytesToBigInt(randomBytes(32))
    if (candidate >= 1n && candidate < SECP256K1_ORDER) return candidate
  }
}
