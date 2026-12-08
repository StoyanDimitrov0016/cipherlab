import { useState } from 'react'
import { buildMerkle } from '@/shared/crypto/merkle'

interface UseMerkleTreeOptions {
  readonly initialLeaves: readonly string[]
}

export function useMerkleTree({ initialLeaves }: UseMerkleTreeOptions) {
  const [leaves, setLeaves] = useState<readonly string[]>(initialLeaves)
  const baseline = buildMerkle(initialLeaves)
  const tree = buildMerkle(leaves)

  return {
    leaves,
    editLeaf: (index: number, text: string) =>
      setLeaves(leaves.map((leaf, i) => (i === index ? text : leaf))),
    reset: () => setLeaves(initialLeaves),
    tree,
    /** levels[level][i] is true when that node's hash differs from the original tree's. */
    changed: tree.levels.map((level, l) => level.map((hash, i) => hash !== baseline.levels[l][i])),
    edited: tree.root !== baseline.root,
  }
}
