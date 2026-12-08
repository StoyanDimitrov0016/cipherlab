import { createFileRoute } from '@tanstack/react-router'
import { WalletsPage } from '@/features/wallets/page'

export const Route = createFileRoute('/wallets')({
  head: () => ({ meta: [{ title: 'Wallets & addresses · Cryptography, by hand' }] }),
  component: WalletsPage,
})
