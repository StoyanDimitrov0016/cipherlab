import { createFileRoute } from '@tanstack/react-router'
import { RandomnessPage } from '@/features/randomness/page'

export const Route = createFileRoute('/randomness')({
  head: () => ({ meta: [{ title: 'Randomness & entropy · Cryptography, by hand' }] }),
  component: RandomnessPage,
})
