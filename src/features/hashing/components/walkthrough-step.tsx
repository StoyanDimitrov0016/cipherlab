import type { ReactNode } from 'react'
import { Lesson } from '@/shared/lesson/lesson'
import { Subheading } from '@/shared/lesson/subheading'
import { Widget } from '@/shared/lesson/widget'

interface WalkthroughStepProps {
  readonly number: number
  readonly title: string
  /** Label on the data card, naming what is shown in it. */
  readonly dataLabel: string
  /** Why this step exists, as prose paragraphs. */
  readonly why: ReactNode
  readonly children: ReactNode
}

/** One stage of the SHA-256 recipe, in the page's usual rhythm: subheading, prose, then data. */
export function WalkthroughStep({ number, title, dataLabel, why, children }: WalkthroughStepProps) {
  return (
    <>
      <Subheading>
        Step {number} · {title}
      </Subheading>
      <Lesson>{why}</Lesson>
      <Widget label={dataLabel}>{children}</Widget>
    </>
  )
}
