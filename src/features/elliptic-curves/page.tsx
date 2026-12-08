import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { CurveExplorer } from './components/curve-explorer'
import { PointAddition } from './components/point-addition'
import { RealAddition } from './components/real-addition'
import { ScalarMultiplication } from './components/scalar-multiplication'
import { Secp256k1Constants } from './components/secp256k1-constants'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'

export function EllipticCurvesPage() {
  return (
    <ChapterLayout chapter="/elliptic-curves">
      <Lesson>
        <p>
          Chapter 3 gave us one "easy forwards, hopeless backwards" operation: raising a number to a
          power on a clock. This chapter builds a second, with a strange twist. Instead of
          multiplying <em>numbers</em>, we add <em>points on a curve</em>, and it turns out to give
          the same one-way street with much smaller numbers. It is the engine under Bitcoin's keys
          and signatures.
        </p>
      </Lesson>

      <Section id="curve" kicker="The shape" title="A curve, then a cloud of dots">
        <Subheading>Just an equation</Subheading>
        <Lesson>
          <p>
            An elliptic curve (despite the name, nothing to do with ellipses) is every pair (x, y)
            satisfying an equation of the form <code>y² = x³ + ax + b</code>. Bitcoin uses the
            simplest case, <strong>y² = x³ + 7</strong>. Over ordinary numbers it draws a smooth,
            symmetric curve with a single hump to the left and two arms flaring out to the right.
          </p>
        </Lesson>
        <Subheading>Put it on a clock</Subheading>
        <Lesson>
          <p>
            Now do what chapter 3 taught us: demand that the equation hold <em>modulo a prime</em>{' '}
            p. Only whole numbers from 0 to p − 1 are allowed, and both sides are reduced on the
            clock. The smooth curve shatters into a scatter of isolated dots. Slide the modulus
            below, and toggle the smooth curve on and off to see how little of it survives.
          </p>
          <p>
            Two things to notice. The dots are mirrored top to bottom (if (x, y) is on the curve so
            is (x, p − y), because squaring hides the sign). And there are about p of them, so on a
            256-bit prime there are about 2²⁵⁶ points. Those dots are the "numbers" we will compute
            with.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="The dots are the point">
          The picture of a smooth curve is only a guide to the rule we are about to define. All the
          cryptography happens on the dots: exact whole-number pairs, nothing continuous, nothing
          rounded.
        </Callout>
        <CurveExplorer />
      </Section>

      <Section id="adding" kicker="The rule" title="Adding two points">
        <Subheading>On the smooth curve first</Subheading>
        <Lesson>
          <p>
            The strange discovery that makes curves useful: you can <em>add</em> two points and get
            a third point on the same curve. Draw a straight line through P and Q. It crosses the
            curve at exactly one more place. Flip that crossing over the x axis, and the result is{' '}
            <strong>P + Q</strong>. If P and Q are the same point, use the tangent instead (this is
            "doubling"). If they are vertical mirror images, the line never returns; that result is
            a special "point at infinity" that plays the role of zero.
          </p>
          <p>
            Drag the points below and watch the grey crossing and the amber sum. Put P and Q on the
            same spot to see the tangent.
          </p>
        </Lesson>
        <RealAddition />
        <Subheading>The same rule, on the dots</Subheading>
        <Lesson>
          <p>
            Over the dots there is no line to draw, but the line's slope is just a formula, and
            formulas survive the move to a clock. The slope is a division, which chapter 3 showed us
            how to do with an inverse. Everything else is subtraction and multiplication mod p.
            Choose two dots below (click them in the plot) and read the arithmetic.
          </p>
        </Lesson>
        <Callout kind="note" title="It really is a group">
          Adding points is associative, has a zero (the point at infinity) and every point has a
          negative (its mirror image). Those few facts are why we can treat points like numbers and
          even multiply them, which is what comes next.
        </Callout>
        <PointAddition />
      </Section>

      <Section id="multiplying" kicker="The one-way street" title="Multiplying a point by a number">
        <Subheading>Adding a point to itself, many times</Subheading>
        <Lesson>
          <p>
            Pick a starting point G (the <strong>generator</strong>). Add it to itself: 2G. Again:
            3G. Keep going and the multiples jump across the plot with no visible pattern, until
            after exactly <em>n</em> steps they return to the point at infinity. Drag k below to
            walk along the trail.
          </p>
          <p>
            You do not have to take k steps to compute k·G. <strong>Double-and-add</strong> reads
            the bits of k and doubles the running point once per bit, adding G whenever the bit is
            1. A 256-bit k needs only about 256 doublings and at most as many additions, so
            computing k·G is instant, even when k is huge.
          </p>
        </Lesson>
        <ScalarMultiplication />
        <Subheading>The reverse is the hard part</Subheading>
        <Lesson>
          <p>
            Now flip the question. Someone gives you G and the point k·G, and asks for k. The only
            general method is to try G, 2G, 3G … until you land on the answer: the last stat's worth
            of work, which grows with the size of the group. On the toy curves here that is a
            handful of steps. On the real curve it is about 2²⁵⁶ steps, and even the cleverest known
            attacks need roughly 2¹²⁸.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="This is the whole trick">
          Multiply a point by a secret number k and publish the result: nobody can recover k. That
          one fact, easy forwards and hopeless backwards, is what turns "a random number" into "a
          public key" in the next chapter.
        </Callout>
      </Section>

      <Section id="real" kicker="At full size" title="The real parameters">
        <Subheading>Bitcoin's curve, secp256k1</Subheading>
        <Lesson>
          <p>
            Everything you just did with a prime near 100 is done by Bitcoin with the numbers below:
            the same equation, a 256-bit prime, a fixed generator, and a group of about 2²⁵⁶ points.
            These are not examples; they are the constants the later chapters run on.
          </p>
        </Lesson>
        <Callout kind="note" title="Why these numbers, and why y² = x³ + 7?">
          The constants are fixed by the standard (SEC 2) and the curve has no free parameters to
          tune, unlike some other standardised curves. That "nothing up my sleeve" property is part
          of why Bitcoin's designer chose it.
        </Callout>
        <Secp256k1Constants />
      </Section>
    </ChapterLayout>
  )
}
