import { useState } from 'react'
import { type BlockDraft, GENESIS_PREVIOUS, mineBlock, viewChain } from '../lib/block'

interface UseBlockChainOptions {
  readonly initialTransactions: readonly string[]
}

function mineAll(transactions: readonly string[]): BlockDraft[] {
  const drafts: BlockDraft[] = []
  let previous = GENESIS_PREVIOUS
  for (const text of transactions) {
    const { nonce } = mineBlock(previous, text)
    const draft = { id: `block-${drafts.length + 1}`, transactions: text, nonce }
    drafts.push(draft)
    previous = viewChain(drafts)[drafts.length - 1].view.hash
  }
  return drafts
}

export function useBlockChain({ initialTransactions }: UseBlockChainOptions) {
  const [drafts, setDrafts] = useState(() => mineAll(initialTransactions))
  const chain = viewChain(drafts)
  const [lastWork, setLastWork] = useState<{ index: number; attempts: number } | null>(null)

  return {
    drafts,
    chain,
    lastWork,
    edit: (index: number, transactions: string) =>
      setDrafts(
        drafts.map((d, i) => (i === index ? { id: d.id, transactions, nonce: d.nonce } : d)),
      ),
    mine: (index: number) => {
      const { nonce, attempts } = mineBlock(chain[index].previousHash, drafts[index].transactions)
      setDrafts(
        drafts.map((d, i) => (i === index ? { id: d.id, transactions: d.transactions, nonce } : d)),
      )
      setLastWork({ index, attempts })
    },
    reset: () => {
      setDrafts(mineAll(initialTransactions))
      setLastWork(null)
    },
  }
}
