import { FileCheck2, Lock, Network } from 'lucide-react'
import { Avalanche } from './components/avalanche'
import { Callout } from '@/shared/lesson/callout'
import { CollisionHunt } from './components/collision-hunt'
import { FactsGrid, type Fact } from '@/shared/lesson/facts-grid'
import { Distribution } from './components/distribution'
import { HexCollisionChecker } from './components/hex-collision-checker'
import { Lesson } from '@/shared/lesson/lesson'
import { LiveHasher } from './components/live-hasher'
import { Section } from '@/shared/lesson/section'
import { Sha256Walkthrough } from './components/sha256-walkthrough'
import { Subheading } from '@/shared/lesson/subheading'
import { ChapterLayout } from '@/shared/layout/chapter-layout'

const USES: readonly Fact[] = [
  {
    icon: FileCheck2,
    title: 'Integrity',
    text: 'Publish the hash of a download. Anyone can recompute it and know the file arrived unaltered.',
  },
  {
    icon: Lock,
    title: 'Commitments',
    text: 'Publish a hash of your answer now, reveal the answer later. Nobody can change it in between, yet nobody can read it early.',
  },
  {
    icon: Network,
    title: 'Compact identity',
    text: 'One 32-byte hash can stand for a whole file, or, with Merkle trees, for a million items at once.',
  },
]

export function HashingPage() {
  return (
    <ChapterLayout chapter="/hashing">
      <Lesson>
        <p>
          A hash function takes <strong>any amount of data</strong> and returns a{' '}
          <strong>fixed-size fingerprint</strong>. Same input, same fingerprint, always. Different
          input, a completely different-looking one. And you can't run it backwards.
        </p>
      </Lesson>
      <LiveHasher />

      <Section id="avalanche" kicker="Property 1" title="Change one bit, change everything">
        <Subheading>What “avalanche” means</Subheading>
        <Lesson>
          <p>
            Computers store everything as <strong>bits</strong>: 0s and 1s. A good hash has the{' '}
            <strong>avalanche effect</strong>: flip a single bit of the input and about half of the
            256 output bits flip too, in a pattern nobody can predict.
          </p>
          <p>
            That sounds like a detail, but it is the property that makes hashes useful as
            fingerprints. If similar inputs gave similar outputs, you could creep towards a target
            fingerprint one small edit at a time, checking whether you were getting "warmer". With
            an avalanche there is no warmer: every edit lands you somewhere random.
          </p>
        </Lesson>
        <Subheading>Try it yourself</Subheading>
        <Lesson>
          <p>
            Pick a message; every character is 8 bits, so <code>hello world</code> has 88 you could
            flip. Drag the slider to choose one bit, shown in amber among the message's bits. Then
            compare the two fingerprints. One flip could be luck, so the last chart flips{' '}
            <em>every</em> bit in turn and counts how many output bits moved each time: it centres
            on 128, half of 256, like a fair coin per output bit.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="Why this matters">
          A one-character typo, one flipped bit in a downloaded file, one altered digit in a
          contract: each produces a fingerprint that looks completely unrelated. That is how a
          matching hash can vouch for an entire file.
        </Callout>
        <Avalanche />
      </Section>

      <Section id="distribution" kicker="Property 2" title="No favourites">
        <Subheading>Even spread</Subheading>
        <Lesson>
          <p>
            The second property is about the outputs as a group. A hash should spread inputs{' '}
            <strong>evenly</strong> over all possible fingerprints, so no output is more likely than
            another. If some fingerprints were favoured, they would be easier to hit by luck, and
            patterns in the output would leak information about the input.
          </p>
        </Lesson>
        <Subheading>A bad hash for contrast</Subheading>
        <Lesson>
          <p>
            The demo below hashes <code>item-0</code>, <code>item-1</code>, <code>item-2</code> …
            and counts which of 32 equal slices the first output byte falls into. Compare SHA-256
            against a naive checksum that just adds the input's bytes together: similar inputs give
            similar sums, so its results pile up in a lump.
          </p>
        </Lesson>
        <Lesson>
          <p>
            Switch between the two hashes and raise the number of inputs: the more you hash, the
            sharper the picture. The dashed line is a perfectly even spread.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="What to look for">
          SHA-256's bars all hover around the dashed line: no favourites, however many inputs you
          throw at it. The checksum's lump means a few outputs are hit constantly and most never,
          which is exactly the weakness an attacker would exploit.
        </Callout>
        <Distribution />
      </Section>

      <Section id="how" kicker="Under the hood" title="How SHA-256 actually computes">
        <Subheading>No magic, just a recipe</Subheading>
        <Lesson>
          <p>
            So far SHA-256 has been a black box. It is not magic: it is a fixed recipe of rotations,
            XORs and additions on 32-bit numbers, repeated enough times that every input bit
            influences every output bit.
          </p>
          <p>
            The constants in it are not secret or arbitrary either. They are the fractional parts of
            the square roots and cube roots of the first primes, so nobody could have hidden a
            trapdoor in them. Anyone can recompute them and check.
          </p>
        </Lesson>
        <Subheading>The four steps</Subheading>
        <Lesson>
          <p>
            For each 64-byte block of the message: <strong>(1)</strong> pad the message to fit,{' '}
            <strong>(2)</strong> stretch the block into 64 words, <strong>(3)</strong> run 64 rounds
            of scrambling, <strong>(4)</strong> add the result back in. Below, every number is
            computed live from your message.
          </p>
        </Lesson>
        <Callout kind="note" title="Want to check it isn't faking?">
          This site's SHA-256 is verified against Node's built-in implementation on hundreds of
          random inputs (<code>pnpm verify</code>). The final digest above matches the one in the
          first widget for the same text.
        </Callout>
        <Sha256Walkthrough />
      </Section>

      <Section id="collisions" kicker="The catch" title="Collisions must exist">
        <Subheading>The pigeonhole problem</Subheading>
        <Lesson>
          <p>
            There are infinitely many possible inputs but only 2²⁵⁶ outputs. By the{' '}
            <strong>pigeonhole principle</strong>, if you put more pigeons than holes, some hole
            gets two. Some different inputs <em>must</em> therefore share a fingerprint: that is
            called a <strong>collision</strong>.
          </p>
          <p>
            Security does not mean collisions don't exist. It means finding one is{' '}
            <em>infeasible</em>. To see how that depends on size, we will shrink the hash until it
            becomes easy.
          </p>
        </Lesson>
        <Subheading>Shrink the hash, find a collision</Subheading>
        <Lesson>
          <p>
            We keep only the first few bits of each SHA-256 digest, as if the hash were that short:
            fewer bits, fewer possible fingerprints, sooner a repeat. The search hashes the texts{' '}
            <code>try-0</code>, <code>try-1</code>, <code>try-2</code> … in order and remembers each
            shortened fingerprint until one appears twice. Those two numbered texts are the
            colliding pair. It runs by itself when you let go of the slider.
          </p>
          <p>
            In the result, the highlighted part is what we kept, identical for both texts. The
            greyed rest still differs, which is why a truncated hash is a weak one.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="The birthday effect">
          You need far fewer tries than the number of outputs: roughly its square root. That is why
          a 23-person room has a coin-flip chance of two shared birthdays, and why a 256-bit hash
          takes about 2¹²⁸ tries to collide, more than every computer on Earth could do in the age
          of the universe.
        </Callout>
        <CollisionHunt />
        <Subheading>When a real hash fell: MD5</Subheading>
        <Lesson>
          <p>
            <strong>MD5</strong> is an older hash function from 1991 with a 128-bit output. For
            years it was everywhere: file checksums, certificates, password storage. In 2004
            researchers showed how to build two different messages with the same MD5. Below is their
            actual pair, two different 128-byte messages. Notice that SHA-256 still tells them
            apart.
          </p>
        </Lesson>
        <Lesson>
          <p>
            The boxes are pre-filled with that pair. Edit either one, or press{' '}
            <em>Change one byte of B</em> to watch the collision vanish: flip a single bit and MD5
            tells the two apart again.
          </p>
        </Lesson>
        <Callout kind="warning" title="So what should I use?">
          Never use MD5 (or SHA-1, broken in 2017) where an attacker might benefit from a collision.
          SHA-256 has no known weakness. Hash functions don't "expire" suddenly; they erode, and the
          field moves before they fail.
        </Callout>
        <HexCollisionChecker />
      </Section>

      <Section id="next" kicker="What you now hold" title="A fingerprint is a primitive">
        <Subheading>Three things a hash gives you</Subheading>
        <Lesson>
          <p>
            Everything above reduces to one tool: a short, unforgeable stand-in for any piece of
            data. On its own it already does real work, and it becomes a building block for the
            chapters that follow.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="Easy to check, hard to forge">
          Computing a hash takes microseconds; finding an input for a chosen hash is out of reach.
          That lopsidedness, cheap in one direction and hopeless in the other, is the pattern to
          watch for. It returns with elliptic curves, where multiplying is easy and undoing it is
          not.
        </Callout>
        <FactsGrid facts={USES} />
      </Section>
    </ChapterLayout>
  )
}
