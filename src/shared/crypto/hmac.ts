import { concatBytes } from './bytes'
import { sha256 } from './sha256'
import { sha512 } from './sha512'

type HashFunction = (message: Uint8Array) => Uint8Array

/** HMAC: a hash made to take a secret key, by hashing twice with padded copies of the key. */
function hmac(hash: HashFunction, blockSize: number, key: Uint8Array, message: Uint8Array) {
  const shortKey = key.length > blockSize ? hash(key) : key
  const padded = new Uint8Array(blockSize)
  padded.set(shortKey)
  const inner = padded.map((b) => b ^ 0x36)
  const outer = padded.map((b) => b ^ 0x5c)
  return hash(concatBytes(outer, hash(concatBytes(inner, message))))
}

export function hmacSha256(key: Uint8Array, message: Uint8Array): Uint8Array {
  return hmac(sha256, 64, key, message)
}

export function hmacSha512(key: Uint8Array, message: Uint8Array): Uint8Array {
  return hmac(sha512, 128, key, message)
}
