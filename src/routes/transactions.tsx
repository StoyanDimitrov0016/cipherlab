import { createFileRoute } from '@tanstack/react-router'
import { TransactionsPage } from '@/features/transactions/page'

export const Route = createFileRoute('/transactions')({
  head: () => ({ meta: [{ title: 'Transactions · Cryptography, by hand' }] }),
  component: TransactionsPage,
})
