import { createFileRoute } from '@tanstack/react-router'
import { BlocksPage } from '@/features/blocks/page'

export const Route = createFileRoute('/blocks')({
  head: () => ({ meta: [{ title: 'Blocks & proof of work · Cryptography, by hand' }] }),
  component: BlocksPage,
})
