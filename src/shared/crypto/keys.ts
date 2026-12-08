import { type AffinePoint } from './elliptic-curve'
import { bytesToBigInt, fromHex, toHex } from './bytes'
import { isValidPrivateKey, publicKey, serializePublicKey } from './secp256k1'

/** Hex text (optionally 0x-prefixed) → a private key, or `null` when it is not a valid one. */
export function parsePrivateKey(text: string): bigint | null {
  const hex = text.trim().replace(/^0x/i, '')
  if (!/^[0-9a-fA-F]{1,64}$/.test(hex)) return null
  const d = bytesToBigInt(fromHex(hex.padStart(hex.length + (hex.length % 2), '0')))
  return isValidPrivateKey(d) ? d : null
}

export interface KeyPair {
  readonly privateKey: bigint
  readonly point: AffinePoint
  readonly compressed: string
  readonly uncompressed: string
  /** Doublings and additions double-and-add needed to compute d·G. */
  readonly doublings: number
  readonly additions: number
}

export function keyPairOf(privateKey: bigint): KeyPair {
  const point = publicKey(privateKey)
  const bits = privateKey.toString(2)
  return {
    privateKey,
    point,
    compressed: toHex(serializePublicKey(point, true)),
    uncompressed: toHex(serializePublicKey(point, false)),
    doublings: bits.length - 1,
    additions: bits.replaceAll('0', '').length - 1,
  }
}
