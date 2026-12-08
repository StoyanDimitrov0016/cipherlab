import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'
import { AddressPipeline } from './components/address-pipeline'
import { AddressTypoCheck } from './components/address-typo-check'
import { HdWallet } from './components/hd-wallet'

export function WalletsPage() {
  return (
    <ChapterLayout chapter="/wallets">
      <Lesson>
        <p>
          Now the pieces start to combine. A Bitcoin wallet is not a container of coins; it is a
          keeper of private keys. The coins live on the public ledger, and whoever can sign with the
          right key can spend them. Everything in this chapter is the toolbox from Part 1 and Part 2
          assembled into the thing people actually type and share: an address.
        </p>
      </Lesson>

      <Section id="address" kicker="Public key to address" title="Shrinking a key into an address">
        <Subheading>Hash, hash again, then add a safety net</Subheading>
        <Lesson>
          <p>
            You could pay straight to a public key, but Bitcoin pays to a <strong>hash</strong> of
            it. The recipe: take the compressed public key, hash it with SHA-256, hash that with
            RIPEMD-160 (a different hash, which shortens the result to 20 bytes), prepend a version
            byte, append a 4-byte checksum, and write the whole thing in Base58. Base58 is just base
            62 without the look-alike characters 0, O, I and l, so an address survives being read
            aloud or copied by hand.
          </p>
          <p>
            Hashing the key has a quiet benefit: until you spend, the public key itself is never
            published, only its fingerprint. Change a single digit of the private key below and
            every line after it changes completely, which is the avalanche effect from chapter 1.
          </p>
        </Lesson>
        <AddressPipeline />
      </Section>

      <Section id="checksum" kicker="Safety net" title="Why a typo cannot send money into the void">
        <Subheading>The checksum</Subheading>
        <Lesson>
          <p>
            The last four bytes of an address are the start of a double SHA-256 over the rest. A
            wallet recomputes them before sending. If you mistype any character, the new data hashes
            to something else and the check fails with overwhelming probability (a random typo slips
            through only 1 time in 4 billion). Use the button to damage a valid address and watch it
            get rejected.
          </p>
        </Lesson>
        <Callout kind="note" title="A checksum detects mistakes, it does not stop attackers">
          Anyone can compute a correct checksum for any data. It protects against honest slips, not
          against someone who deliberately swaps in their own address, so always check an address
          you paste.
        </Callout>
        <AddressTypoCheck />
      </Section>

      <Section id="hd" kicker="One backup" title="A whole wallet from one seed">
        <Subheading>Hierarchical deterministic wallets</Subheading>
        <Lesson>
          <p>
            Reusing one address forever hurts privacy, but backing up a new random key per payment
            would be unbearable. BIP 32 solves it: a single <strong>seed</strong> is run through
            HMAC-SHA512 to make a master key, and each child key is derived from its parent plus an
            index. The path <code>m/44'/0'/0'/0/3</code> reads as "from the master, down these
            numbered steps"; the apostrophe marks a hardened step, which hashes the parent{' '}
            <em>private</em> key so a leaked public key cannot reveal its siblings.
          </p>
          <p>
            Same seed, same addresses, always. Back up the seed once and every past and future
            address is recoverable. Real wallets write the seed as 12 or 24 words (BIP 39). That
            word list is not bundled here, so this demo accepts any text; the derivation below it is
            the real thing.
          </p>
        </Lesson>
        <Callout kind="warning" title="A text seed like this is guessable">
          "correct horse battery staple" is famous, so anyone can derive these addresses. A real
          seed must come from a secure random source, exactly as in the randomness chapter.
        </Callout>
        <HdWallet />
      </Section>
    </ChapterLayout>
  )
}
