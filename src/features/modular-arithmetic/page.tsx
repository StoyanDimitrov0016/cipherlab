import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'
import { ClockArithmetic } from './components/clock-arithmetic'
import { ModularInverse } from './components/modular-inverse'
import { ModularPowers } from './components/modular-powers'
import { MultiplicationTable } from './components/multiplication-table'

export function ModularArithmeticPage() {
  return (
    <ChapterLayout chapter="/modular-arithmetic">
      <Lesson>
        <p>
          Cryptography needs numbers that are <strong>exact</strong> and <strong>bounded</strong>.
          Ordinary arithmetic is neither: decimals round off, and integers grow without limit. The
          fix is something you already use every day when you read a clock.
        </p>
      </Lesson>

      <Section id="clock" kicker="The idea" title="Counting on a clock">
        <Subheading>Wrapping around</Subheading>
        <Lesson>
          <p>
            It is 9 o'clock. What time is it in 5 hours? Not 14: the clock wraps, so 2. You computed{' '}
            <strong>9 + 5 mod 12</strong>. "Mod" means keep only the remainder after dividing, so
            the numbers never leave a fixed range. The size of that range is the{' '}
            <strong>modulus</strong>.
          </p>
          <p>
            Nothing forces the modulus to be 12. Change it below and watch both the sum and the
            product land back on the clock. Every result is a whole number between 0 and the modulus
            minus one, so any value fits in a fixed number of bits.
          </p>
        </Lesson>
        <ClockArithmetic />
        <Callout kind="takeaway" title="Why cryptography wants this">
          Finite means exact (no rounding), bounded (a fixed number of bits), and, as the next steps
          show, strangely good at scrambling. Everything in the curve chapter happens on a clock
          whose modulus is a 256-bit prime.
        </Callout>
      </Section>

      <Section id="division" kicker="The catch" title="Can you divide on a clock?">
        <Subheading>Inverses and the prime modulus</Subheading>
        <Lesson>
          <p>
            Addition, subtraction and multiplication all behave. Division is the delicate one. To
            divide by 3 on a clock we need a number that undoes multiplying by 3: an{' '}
            <strong>inverse</strong>, some x with 3 × x ≡ 1. Sometimes none exists.
          </p>
          <p>
            Pick a prime modulus in the table below and every non-zero row contains a 1: each number
            has an inverse. Pick a composite one, like 12, and rows for 2, 3, 4, 6, 8, 9 and 10 have
            none. A number has an inverse exactly when it shares no factor with the modulus, which
            is always true when the modulus is prime. That is why curves are built on prime moduli.
          </p>
        </Lesson>
        <MultiplicationTable />
        <Subheading>Computing an inverse</Subheading>
        <Lesson>
          <p>
            You will not find inverses by scanning a table when the modulus has 78 digits. The{' '}
            <strong>extended Euclidean algorithm</strong> finds one in a few hundred steps by
            repeatedly dividing remainders, and reports the gcd along the way, so it also tells you
            when no inverse exists. Try modulus 12 with a = 4 below.
          </p>
        </Lesson>
        <ModularInverse />
      </Section>

      <Section id="powers" kicker="The one-way street" title="Powers that scramble">
        <Subheading>Easy to compute, hard to undo</Subheading>
        <Lesson>
          <p>
            Now raise a number to a power on the clock: <strong>gˣ mod p</strong>. Computing it is
            fast, because squaring repeatedly needs only about log₂(x) steps even when x is
            enormous. But look at the bars: the sequence g¹, g², g³ … bounces around with no
            pattern, so there is no clever way to get from the answer back to x.
          </p>
          <p>
            The honest way to undo it is trial: try x = 1, 2, 3 … until gˣ matches. The last stat
            counts those tries. For a prime near 100 that is trivial; for a 256-bit prime it is
            hopeless. This asymmetry is called the <strong>discrete logarithm problem</strong>, and
            it is the first of two "easy one way, hard the other" tools in this course.
          </p>
        </Lesson>
        <ModularPowers />
        <Callout kind="takeaway" title="Hold on to this">
          Fast to compute, infeasible to reverse: the same shape as hashing, but now with structure
          we can compute <em>with</em>. Chapter 8 uses exactly this to let two people agree on a
          secret in public. Elliptic curves, next, give the same one-way street with far smaller
          numbers.
        </Callout>
      </Section>
    </ChapterLayout>
  )
}
