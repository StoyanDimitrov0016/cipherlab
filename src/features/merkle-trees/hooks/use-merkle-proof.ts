import { useState } from 'react'
import { buildMerkle, merkleProof, verifyProof } from '@/shared/crypto/merkle'

interface UseMerkleProofOptions {
  readonly leaves: readonly string[]
}

export function useMerkleProof({ leaves }: UseMerkleProofOptions) {
  const [leafIndex, setLeafIndex] = useState(5)
  const [tampered, setTampered] = useState(false)
  const [exponent, setExponent] = useState(20)

  const tree = buildMerkle(leaves)
  const proof = merkleProof(tree, leafIndex)
  const claimedText = tampered ? `${leaves[leafIndex]}0` : leaves[leafIndex]
  return {
    leafIndex,
    setLeafIndex,
    tampered,
    setTampered,
    exponent,
    setExponent,
    root: tree.root,
    proof,
    claimedText,
    check: verifyProof(claimedText, proof, tree.root),
  }
}
