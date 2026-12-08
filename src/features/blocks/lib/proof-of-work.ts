import { toHex, utf8 } from '@/shared/crypto/bytes'
import { sha256 } from '@/shared/crypto/sha256'

export interface MiningResult {
  readonly nonce: number
  readonly hash: string
  readonly attempts: number
}

/** Hashes `data + nonce` for nonce = 0, 1, 2 … until the hex digest starts with enough zeros. */
export function mine(data: string, zeroDigits: number): MiningResult {
  const prefix = '0'.repeat(zeroDigits)
  for (let nonce = 0; ; nonce++) {
    const hash = toHex(sha256(utf8(`${data}${nonce}`)))
    if (hash.startsWith(prefix)) return { nonce, hash, attempts: nonce + 1 }
  }
}

/** On average a target of n leading hex zeros takes 16ⁿ tries. */
export function expectedWork(zeroDigits: number): number {
  return 16 ** zeroDigits
}
