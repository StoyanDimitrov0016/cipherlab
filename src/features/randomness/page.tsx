import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'
import { GuessingCost } from './components/guessing-cost'
import { RandomKeyGenerator } from './components/random-key-generator'
import { WeakSeedAttack } from './components/weak-seed-attack'

export function RandomnessPage() {
  return (
    <ChapterLayout chapter="/randomness">
      <Lesson>
        <p>
          Every system in this course ends up resting on one thing: a secret number that nobody else
          can guess. Hashes, signatures and encryption are all machinery built <em>around</em> that
          number. If it is guessable, the machinery protects nothing, however elegant it is.
        </p>
        <p>
          So before any of the clever parts, we should be precise about what "unguessable" means,
          how to measure it, and what it looks like when it goes wrong.
        </p>
      </Lesson>

      <Section
        id="secret"
        kicker="The starting point"
        title="A secret is a number nobody can guess"
      >
        <Subheading>Keys are just big random numbers</Subheading>
        <Lesson>
          <p>
            A private key in the later chapters is nothing more exotic than{' '}
            <strong>256 random bits</strong>. There is no algorithm that "creates" it; you simply
            flip 256 fair coins. The result is one of 2²⁵⁶ possibilities, a number with 78 digits,
            and every one of them is equally likely.
          </p>
          <p>
            The browser has a proper source for this: <code>crypto.getRandomValues</code>. It draws
            on unpredictable events the operating system collects (timings, hardware noise) and
            stretches them with a cryptographic generator. Press the button below a few times.
            Roughly half the bits should be 1 each time, like coin flips, and nothing about one key
            should hint at the next.
          </p>
        </Lesson>
        <RandomKeyGenerator />
        <Callout kind="takeaway" title="Random does not mean it looks messy">
          A key that "looks random" proves nothing, because a predictable process can produce output
          that looks messy too. What matters is how the number was <em>made</em>: from a source an
          attacker cannot observe or reproduce.
        </Callout>
      </Section>

      <Section id="entropy" kicker="Measuring" title="Entropy: counting the possibilities">
        <Subheading>Bits of unpredictability</Subheading>
        <Lesson>
          <p>
            We measure how hard a secret is to guess in <strong>bits of entropy</strong>. A secret
            with <em>n</em> bits is one of 2ⁿ equally likely values, so an attacker needs on average
            2ⁿ⁻¹ guesses: half the space. Each extra bit doubles their work.
          </p>
          <p>
            For a password made of random characters, entropy is its length times log₂ of how many
            characters you can pick from. Try the options below. A short lowercase password is
            cracked by a laptop in minutes; a long mixed one pushes past what any attacker can
            afford, and 128 bits is out of reach of every attacker in the list at once.
          </p>
        </Lesson>
        <GuessingCost />
        <Callout kind="note" title="Only truly random choices count">
          The calculator assumes every character was chosen independently at random. A password a
          human invents ("Summer2024!") has far less entropy than its length suggests, because
          people choose from a tiny set of habits. That is why keys come from machines, not minds.
        </Callout>
      </Section>

      <Section id="failure" kicker="When it goes wrong" title="Strong-looking keys from weak seeds">
        <Subheading>The seed is the real secret</Subheading>
        <Lesson>
          <p>
            Ordinary programming-language generators (like <code>Math.random</code>) are
            deterministic: give one the same <em>seed</em> and it replays the same sequence. That is
            fine for shuffling a playlist and fatal for a key. If a key was generated from a seed
            with only 20 bits, the key can have as many digits as you like; it still has only 20
            bits of strength, because an attacker can simply try every seed.
          </p>
          <p>
            Below, a victim's "128-bit" key was grown from a small seed. Slide the seed size up and
            let the attacker rebuild keys from seed 0, 1, 2 … until one matches. Each added bit
            doubles the work, so the attack grows with the <em>seed</em>, never with the key's
            length.
          </p>
        </Lesson>
        <WeakSeedAttack />
        <Callout kind="warning" title="This has happened, repeatedly">
          A 2006 change to Debian's OpenSSL left key generation seeded by little more than the
          process ID, so only about 32,000 different keys existed. In 2013 a flaw in Android's
          random generator made apps reuse a signing nonce, and private keys were recovered from the
          signatures (chapter 7 shows how). In both cases the maths was perfect; the randomness was
          not.
        </Callout>
      </Section>

      <Section id="next" kicker="Carrying this forward" title="What you now hold">
        <Lesson>
          <p>
            Remember the shape of the argument: security is a count of possibilities against an
            attacker's speed. Elliptic-curve keys will be 256 bits because that count is large
            enough that no amount of hardware changes the answer. The next two chapters build the
            number system and the curve that turn such a secret into something you can publish
            safely.
          </p>
        </Lesson>
      </Section>
    </ChapterLayout>
  )
}
