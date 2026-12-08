import type { ReactNode } from 'react'
import { Eyebrow } from '@/shared/layout/eyebrow'
import { Separator } from '@/shared/ui/separator'

interface SectionProps {
  readonly id: string
  readonly kicker: string
  readonly title: string
  readonly children: ReactNode
}

export function Section({ id, kicker, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 pb-6">
      <Separator className="mb-14" />
      <Eyebrow>{kicker}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {children}
    </section>
  )
}
