import { createFileRoute } from '@tanstack/react-router'
import { SignaturesPage } from '@/features/signatures/page'

export const Route = createFileRoute('/signatures')({
  head: () => ({ meta: [{ title: 'Signatures & verification · Cryptography, by hand' }] }),
  component: SignaturesPage,
})
