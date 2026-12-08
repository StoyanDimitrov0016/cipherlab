import { createFileRoute } from '@tanstack/react-router'
import { MerkleTreesPage } from '@/features/merkle-trees/page'

export const Route = createFileRoute('/merkle-trees')({
  head: () => ({ meta: [{ title: 'Merkle trees · Cryptography, by hand' }] }),
  component: MerkleTreesPage,
})
