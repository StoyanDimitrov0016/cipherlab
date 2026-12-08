import { KeyRound, Share2, UserCheck } from 'lucide-react'
import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { BruteForceKey } from './components/brute-force-key'
import { KeyPairGenerator } from './components/key-pair-generator'
import { Callout } from '@/shared/lesson/callout'
import { FactsGrid, type Fact } from '@/shared/lesson/facts-grid'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'

const ROLES: readonly Fact[] = [
  {
    icon: KeyRound,
    title: 'Private key',
    text: 'A random number d. It never leaves you. Whoever knows it can act as you, and nobody else can.',
  },
  {
    icon: Share2,
    title: 'Public key',
    text: 'The point d·G. Publish it freely: it lets others check your signatures or send you secrets.',
  },
  {
    icon: UserCheck,
    title: 'Identity',
    text: 'There is no account and no registry. You are the person who can show you know d.',
  },
]

export function KeysPage() {
  return (
    <ChapterLayout chapter="/keys">
      <Lesson>
        <p>
          We now have every ingredient. Chapter 2 gave us secret random numbers, chapter 4 gave us a
          curve where multiplying a point by a number is easy to do and infeasible to undo. Put them
          together and you get the idea that runs through the rest of this course: a{' '}
          <strong>key pair</strong>.
        </p>
      </Lesson>

      <Section id="pair" kicker="The construction" title="From a secret to something you can share">
        <Subheading>A private key and its public key</Subheading>
        <Lesson>
          <p>
            Pick a random number <em>d</em> between 1 and n − 1 (the order of the curve). That is
            your <strong>private key</strong>. Multiply the generator by it:{' '}
            <strong>Q = d·G</strong>. That point is your <strong>public key</strong>. Anyone can see
            Q, but recovering d from it is the discrete logarithm problem from chapters 3 and 4.
          </p>
          <p>
            Edit the private key below, or roll a new one. The public key is computed live on the
            real secp256k1 curve, using the double-and-add loop from the last chapter. A key of 1
            gives G itself; a key of 2 gives 2G. Notice how little a one-digit change in the private
            key resembles the public key: there is no visible relationship to exploit.
          </p>
        </Lesson>
        <KeyPairGenerator />
        <Subheading>Why the public key has a "compressed" form</Subheading>
        <Lesson>
          <p>
            A point has two coordinates, but given x the curve equation leaves only two choices for
            y (a value and its mirror), told apart by whether y is even or odd. So a public key can
            be stored as one parity byte (<code>02</code> for even, <code>03</code> for odd)
            followed by x: 33 bytes instead of 65. The first byte of the compressed line above is
            exactly that parity.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="The relationship runs one way">
          Computing the public key from the private key takes a few hundred curve operations,
          milliseconds on any device. Going the other way is the hard problem the next widget puts a
          number on.
        </Callout>
      </Section>

      <Section id="attack" kicker="Why it is safe" title="Trying to go backwards">
        <Subheading>The best attack is guessing</Subheading>
        <Lesson>
          <p>
            Suppose you hold someone's public key and want their private key. With nothing better
            than the group structure, you compute G, 2G, 3G … until one equals Q. The count of
            points you compute is the private key itself.
          </p>
          <p>
            Below we shrink the secret to a handful of bits and let an attacker try. Note the number
            in the last box: it takes the speed of <em>this very computer</em> and applies it to a
            full 256-bit key. The answer is not a long time; it is an absurd one, many multiples of
            the age of the universe, for a single key.
          </p>
        </Lesson>
        <Callout kind="note" title="Smarter attacks exist, but not smart enough">
          Algorithms like Pollard's rho find the key in about √n steps instead of n, which for a
          256-bit curve is still around 2¹²⁸. That is why a 256-bit curve is rated "128-bit secure",
          and why the key sizes in this course are not arbitrary.
        </Callout>
        <BruteForceKey />
      </Section>

      <Section id="roles" kicker="What it is for" title="Two halves, two jobs">
        <Subheading>What each half does</Subheading>
        <Lesson>
          <p>
            The split is the whole point. The private half stays secret and does things only you can
            do; the public half is handed to everyone and lets them check or send without ever
            learning the secret.
          </p>
        </Lesson>
        <FactsGrid facts={ROLES} />
        <Callout kind="takeaway" title="What comes next">
          Chapter 7 uses the private key to <em>sign</em> a message so anyone holding your public
          key can verify it. Chapter 8 uses the pair to agree on a shared secret over an open
          channel. Same key pair, two different jobs.
        </Callout>
      </Section>
    </ChapterLayout>
  )
}
