import { bigIntToBytes, bytesToBigInt, concatBytes, utf8 } from '@/shared/crypto/bytes'
import { hmacSha512 } from '@/shared/crypto/hmac'
import { mod } from '@/shared/math/modular'
import { SECP256K1_ORDER, publicKey, serializePublicKey } from '@/shared/crypto/secp256k1'

export const HARDENED = 0x80000000

export interface ExtendedKey {
  readonly privateKey: bigint
  readonly chainCode: Uint8Array
}

function split(digest: Uint8Array): ExtendedKey {
  return { privateKey: bytesToBigInt(digest.slice(0, 32)), chainCode: digest.slice(32) }
}

/** The master key: HMAC-SHA512 of the seed, keyed by the text "Bitcoin seed". */
export function masterKey(seed: Uint8Array): ExtendedKey {
  return split(hmacSha512(utf8('Bitcoin seed'), seed))
}

function indexBytes(index: number): Uint8Array {
  return bigIntToBytes(BigInt(index), 4)
}

/**
 * One derivation step (BIP 32). Hardened children hash the parent *private* key, so a public
 * key alone cannot derive them; ordinary children hash the parent public key.
 */
export function childKey(parent: ExtendedKey, index: number): ExtendedKey {
  const data =
    index >= HARDENED
      ? concatBytes(Uint8Array.of(0x00), bigIntToBytes(parent.privateKey, 32), indexBytes(index))
      : concatBytes(serializePublicKey(publicKey(parent.privateKey), true), indexBytes(index))
  const child = split(hmacSha512(parent.chainCode, data))
  return {
    privateKey: mod(child.privateKey + parent.privateKey, SECP256K1_ORDER),
    chainCode: child.chainCode,
  }
}

/** Parses "m/44'/0'/0'/0/1" into derivation indices; an apostrophe marks a hardened step. */
export function parsePath(path: string): number[] {
  return path
    .split('/')
    .slice(1)
    .map((part) =>
      part.endsWith("'") ? Number.parseInt(part, 10) + HARDENED : Number.parseInt(part, 10),
    )
}

export function deriveKey(seed: Uint8Array, path: string): ExtendedKey {
  return parsePath(path).reduce(childKey, masterKey(seed))
}
