import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { DiffieHellmanDemo } from './components/diffie-hellman-demo'
import { EcdhDemo } from './components/ecdh-demo'
import { SecureChannel } from './components/secure-channel'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'

export function KeyExchangePage() {
  return (
    <ChapterLayout chapter="/key-exchange">
      <Lesson>
        <p>
          Signatures prove who wrote something. They do not keep it private. To hide a message you
          need encryption, and good encryption needs both sides to hold the same secret key. That
          leaves an old puzzle: how do two people who have never met agree on a secret when every
          word they exchange is overheard?
        </p>
        <p>
          The answer, published by Whitfield Diffie and Martin Hellman in 1976, looks like a magic
          trick. It runs on the exact one-way operations from the earlier chapters.
        </p>
      </Lesson>

      <Section id="dh" kicker="The trick" title="Agreeing on a secret in public">
        <Subheading>Mixing paint, in numbers</Subheading>
        <Lesson>
          <p>
            The classic picture: Alice and Bob publicly agree on a common colour of paint. Each
            secretly adds a private colour, and they swap the mixtures. Each then adds their own
            private colour to what they received. Both end with the same final mixture (common +
            Alice's + Bob's), but anyone watching saw only mixtures, and paint cannot be un-mixed.
          </p>
          <p>
            In numbers, "mixing" is raising a base to a power on a clock (chapter 3). Alice picks
            secret <em>a</em> and sends <strong>A = gᵃ</strong>; Bob picks <em>b</em> and sends{' '}
            <strong>B = gᵇ</strong>. Alice computes <strong>Bᵃ = gᵇᵃ</strong>; Bob computes{' '}
            <strong>Aᵇ = gᵃᵇ</strong>. Powers commute, so both get the same number. Eve sees g, A
            and B, but turning A back into <em>a</em> is the discrete logarithm problem.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="With tiny numbers Eve wins, and that is the lesson">
          Eve's guess count stays small because p is small. Make p 2,000 bits long and the same
          counting argument puts her out of reach. The protocol never changes; only the size does.
        </Callout>
        <DiffieHellmanDemo />
      </Section>

      <Section id="ecdh" kicker="On the curve" title="The same trick with points">
        <Subheading>Elliptic-curve Diffie–Hellman</Subheading>
        <Lesson>
          <p>
            Replace "raise g to a power" with "multiply a point by a number" and nothing else
            changes. Alice's public key is <strong>A = a·G</strong>, Bob's is{' '}
            <strong>B = b·G</strong> (just the key pairs from chapter 6). Alice computes{' '}
            <strong>a·B = a·b·G</strong>; Bob computes <strong>b·A = b·a·G</strong>. Multiplication
            of numbers commutes, so both reach the same point, and its x coordinate is the shared
            secret. A 256-bit curve gives the same security as a far longer clock, which is why
            nearly all modern systems use it.
          </p>
        </Lesson>
        <Callout kind="note" title="Use separate keys for separate jobs">
          The same key pair <em>can</em> technically sign and exchange, but good practice (and real
          protocols) uses distinct keys for each, so a weakness in one job cannot leak into the
          other.
        </Callout>
        <EcdhDemo />
      </Section>

      <Section
        id="encrypt"
        kicker="Using the secret"
        title="From a shared point to a locked message"
      >
        <Subheading>Hash it into a key, then scramble the message</Subheading>
        <Lesson>
          <p>
            A shared point is not yet a key. First hash its x coordinate with SHA-256 to get a
            uniform 32-byte key. Then use that key to scramble the message with a{' '}
            <strong>symmetric cipher</strong>: one where the same key locks and unlocks. Ours is a
            deliberately simple teaching cipher built from the hash you already know. It hashes the
            key with a counter (0, 1, 2 …) to make a long stream of unpredictable bytes, and XORs
            the message with it. XOR is its own undo, so decrypting is the same operation.
          </p>
          <p>
            Below, Bob decrypts perfectly because his half of the exchange gave him the same key.
            Eve, who saw both public keys but has no private key, tries a key of her own and gets
            noise. Roll her dice for a different guess; it never works.
          </p>
        </Lesson>
        <Callout kind="warning" title="Do not build this at home">
          This cipher is a lesson, not a product: it has no authentication (an attacker can flip
          bits of the ciphertext undetected) and breaks badly if a key is reused. Real systems use
          AES-GCM or ChaCha20-Poly1305, written and reviewed by specialists.
        </Callout>
        <SecureChannel />
      </Section>

      <Section id="next" kicker="Where this fits" title="Primitives, complete">
        <Lesson>
          <p>
            That finishes the toolbox: hashes (fingerprints), Merkle trees (fingerprints of many
            things), curves and keys (one-way public identities), signatures (proof of approval) and
            key exchange (secrets in public). All of it is in daily use: hashes and signatures
            protect software updates, and key exchange sets up the encrypted connection your browser
            is using right now. The next part combines every piece into a working cryptocurrency.
          </p>
        </Lesson>
      </Section>
    </ChapterLayout>
  )
}
