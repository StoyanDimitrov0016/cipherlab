import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { FormulaDetails } from '@/shared/lesson/formula-details'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'
import { NonceReuseAttack } from './components/nonce-reuse-attack'
import { SignatureLab } from './components/signature-lab'

export function SignaturesPage() {
  return (
    <ChapterLayout chapter="/signatures">
      <Lesson>
        <p>
          A handwritten signature is the same on every page you sign, which is exactly why it is
          easy to forge and easy to peel off one document and paste onto another. A digital
          signature fixes both flaws: it depends on the <em>content</em> of what is signed, and it
          can only be produced by someone who holds a particular secret.
        </p>
        <p>
          This chapter builds a widely deployed scheme, <strong>ECDSA</strong>, from the pieces you
          already have: a hash, a private key, a public key, and arithmetic on a curve.
        </p>
      </Lesson>

      <Section id="recipe" kicker="The scheme" title="Signing and verifying">
        <Subheading>The recipe</Subheading>
        <Lesson>
          <p>
            To sign a message with private key <em>d</em>: hash the message to a number{' '}
            <strong>z</strong>. Choose a one-time random number <strong>k</strong> (the nonce) and
            compute the point k·G; its x coordinate is <strong>r</strong>. Then mix everything
            together into <strong>s = k⁻¹ (z + r·d) mod n</strong>. The pair <strong>(r, s)</strong>{' '}
            is the signature. Neither k nor d can be read out of it.
          </p>
          <p>
            To verify, you need only the message, the signature and the public key Q = d·G. Compute{' '}
            <strong>u₁ = z/s</strong> and <strong>u₂ = r/s</strong>, then the point{' '}
            <strong>u₁·G + u₂·Q</strong>. If its x coordinate equals r, the signature is valid.
            Nothing secret was needed.
          </p>
        </Lesson>
        <Subheading>Try it: sign, then break it</Subheading>
        <Lesson>
          <p>
            Everything below is computed on the real curve. Sign a message, then play the part of an
            attacker between signer and verifier: change a letter of the received message, or
            corrupt the signature by one. The verifier's recomputed x coordinate stops matching r
            and the verdict flips, with no way for the attacker to repair it.
          </p>
        </Lesson>
        <SignatureLab />
        <FormulaDetails>
          <p>Why verification works:</p>
          <p>s = k⁻¹(z + r·d) ⇒ k = s⁻¹(z + r·d) = u₁ + u₂·d</p>
          <p>so k·G = u₁·G + u₂·(d·G) = u₁·G + u₂·Q</p>
          <p className="mt-2 font-sans">
            The signer's secret point k·G has x coordinate r. The verifier rebuilds the same point
            without k, using only public values, and checks its x coordinate against r.
          </p>
        </FormulaDetails>
        <Callout kind="takeaway" title="What a valid signature proves">
          That someone who knows the private key approved <em>exactly this</em> message. Alter one
          bit of the message and the signature no longer fits; move the signature to another message
          and it fails too. It does not hide the message (signed text is still readable), and it
          proves possession of a key, not who a person really is.
        </Callout>
      </Section>

      <Section id="nonce" kicker="The sharp edge" title="The nonce must never repeat">
        <Subheading>Two signatures, one mistake</Subheading>
        <Lesson>
          <p>
            Look at s = k⁻¹ (z + r·d). If a signer uses the <em>same</em> k for two different
            messages, r is the same too, and the two signatures give two equations in the two
            unknowns k and d. An onlooker subtracts them to solve for k, then plugs k back in to
            solve for d. The private key falls out of public data.
          </p>
          <p>
            This is not hypothetical. In 2010 researchers showed Sony's PlayStation 3 signed its
            firmware with a constant k and recovered the master signing key. In 2013 a flaw in
            Android's random generator made apps repeat k, and private keys were recovered from the
            affected signatures. Flip the switch below to watch the attack succeed and fail.
          </p>
        </Lesson>
        <NonceReuseAttack />
        <Callout kind="note" title="How real libraries avoid it">
          Instead of trusting a random generator at the exact moment of signing, modern code derives
          k deterministically from the private key and the message (RFC 6979, which the widgets
          above use). Same message, same k, so nothing leaks; different message, an unrelated k.
        </Callout>
      </Section>
    </ChapterLayout>
  )
}
