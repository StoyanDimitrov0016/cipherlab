import { createFileRoute } from '@tanstack/react-router'
import { KeysPage } from '@/features/keys/page'

export const Route = createFileRoute('/keys')({
  head: () => ({ meta: [{ title: 'Public & private keys · Cryptography, by hand' }] }),
  component: KeysPage,
})
