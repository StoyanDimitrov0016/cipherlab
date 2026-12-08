import { toHex, utf8 } from '@/shared/crypto/bytes'
import { buildMerkle } from '@/shared/crypto/merkle'
import { sha256 } from '@/shared/crypto/sha256'

export const GENESIS_PREVIOUS = '0'.repeat(64)
/** Leading hex zeros a block hash needs. Small, so the browser can mine it in a blink. */
export const TARGET_ZEROS = 3

export interface BlockDraft {
  readonly id: string
  /** One transaction per line. */
  readonly transactions: string
  readonly nonce: number
}

export interface BlockView {
  readonly merkleRoot: string
  readonly hash: string
  readonly meetsTarget: boolean
}

function transactionList(text: string): string[] {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
  return lines.length === 0 ? [''] : lines
}

/** The header commits to the previous block, to every transaction (via the root) and to the nonce. */
export function viewBlock(previousHash: string, draft: BlockDraft): BlockView {
  const merkleRoot = buildMerkle(transactionList(draft.transactions)).root
  const hash = toHex(sha256(utf8(`${previousHash}|${merkleRoot}|${draft.nonce}`)))
  return { merkleRoot, hash, meetsTarget: hash.startsWith('0'.repeat(TARGET_ZEROS)) }
}

/** Tries nonces upward until the header hash meets the target. Returns the nonce and the tries. */
export function mineBlock(
  previousHash: string,
  transactions: string,
): { nonce: number; attempts: number } {
  for (let nonce = 0; ; nonce++) {
    if (viewBlock(previousHash, { id: '', transactions, nonce }).meetsTarget)
      return { nonce, attempts: nonce + 1 }
  }
}

export interface ChainView {
  readonly previousHash: string
  readonly view: BlockView
  /** Valid when it meets the target and every block before it is valid too. */
  readonly valid: boolean
}

export function viewChain(drafts: readonly BlockDraft[]): ChainView[] {
  const result: ChainView[] = []
  let previousHash = GENESIS_PREVIOUS
  let allValid = true
  for (const draft of drafts) {
    const view = viewBlock(previousHash, draft)
    allValid = allValid && view.meetsTarget
    result.push({ previousHash, view, valid: allValid })
    previousHash = view.hash
  }
  return result
}
