import { createFileRoute } from '@tanstack/react-router'
import { KeyExchangePage } from '@/features/key-exchange/page'

export const Route = createFileRoute('/key-exchange')({
  head: () => ({ meta: [{ title: 'Key exchange & encryption · Cryptography, by hand' }] }),
  component: KeyExchangePage,
})
