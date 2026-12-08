import { bigIntToBytes, concatBytes } from '@/shared/crypto/bytes'
import { type AffinePoint, multiply } from '@/shared/crypto/elliptic-curve'
import { SECP256K1 } from '@/shared/crypto/secp256k1'
import { sha256 } from '@/shared/crypto/sha256'

/** ECDH: my private key times their public key. Both sides reach the same point. */
export function sharedPoint(privateKey: bigint, theirPublic: AffinePoint): AffinePoint {
  const point = multiply(SECP256K1, privateKey, theirPublic)
  if (point === null) throw new Error('invalid key pair')
  return point
}

/** Turns the shared point into a symmetric key by hashing its x coordinate. */
export function deriveSymmetricKey(shared: AffinePoint): Uint8Array {
  return sha256(bigIntToBytes(shared.x, 32))
}

/** `length` bytes of keystream: SHA-256(key ‖ 0), SHA-256(key ‖ 1), … */
function keystream(key: Uint8Array, length: number): Uint8Array {
  const blocks: Uint8Array[] = []
  for (let counter = 0; blocks.length * 32 < length; counter++) {
    blocks.push(sha256(concatBytes(key, bigIntToBytes(BigInt(counter), 4))))
  }
  return concatBytes(...blocks).slice(0, length)
}

/**
 * A teaching cipher: XOR the data with a hash-made keystream. XOR is its own inverse, so the
 * same function encrypts and decrypts. NOT for real use: no authentication, nonce handling or
 * review. Real systems use AES-GCM or ChaCha20-Poly1305.
 */
export function xorCipher(key: Uint8Array, data: Uint8Array): Uint8Array {
  const stream = keystream(key, data.length)
  return data.map((byte, i) => byte ^ stream[i])
}
