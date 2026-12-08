import { createFileRoute } from '@tanstack/react-router'
import { HashingPage } from '@/features/hashing/page'

export const Route = createFileRoute('/hashing')({
  head: () => ({ meta: [{ title: 'Hashing | Cipherlab' }] }),
  component: HashingPage,
})
