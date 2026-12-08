import { createFileRoute } from '@tanstack/react-router'
import { EllipticCurvesPage } from '@/features/elliptic-curves/page'

export const Route = createFileRoute('/elliptic-curves')({
  head: () => ({ meta: [{ title: 'Elliptic curves · Cryptography, by hand' }] }),
  component: EllipticCurvesPage,
})
