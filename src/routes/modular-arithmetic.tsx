import { createFileRoute } from '@tanstack/react-router'
import { ModularArithmeticPage } from '@/features/modular-arithmetic/page'

export const Route = createFileRoute('/modular-arithmetic')({
  head: () => ({ meta: [{ title: 'Modular arithmetic · Cryptography, by hand' }] }),
  component: ModularArithmeticPage,
})
