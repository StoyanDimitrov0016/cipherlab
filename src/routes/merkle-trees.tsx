import { createFileRoute } from '@tanstack/react-router'
import { MerkleTreesPage } from '@/features/merkle-trees/page'

export const Route = createFileRoute('/merkle-trees')({
  head: () => ({ meta: [{ title: 'Merkle trees · Cipherlab' }] }),
  component: MerkleTreesPage,
})
