import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'
import { MerkleProofDemo } from './components/merkle-proof-demo'
import { MerkleTreeBuilder } from './components/merkle-tree-builder'

export function MerkleTreesPage() {
  return (
    <ChapterLayout chapter="/merkle-trees">
      <Lesson>
        <p>
          A hash fingerprints one thing. What if you have a thousand things, such as the files in a
          download, and want one fingerprint for all of them, with the extra power to show later
          that any single item was part of it, without handing over the whole list?
        </p>
        <p>
          The answer is a <strong>Merkle tree</strong>, invented by Ralph Merkle in 1979. It is
          nothing more than hashing, repeated in pairs.
        </p>
      </Lesson>

      <Section id="tree" kicker="Many into one" title="Hash the pairs until one hash is left">
        <Subheading>Building the tree</Subheading>
        <Lesson>
          <p>
            Start by hashing every item: these are the leaves. Then hash each neighbouring pair of
            hashes together to make the next level, which is half as long. Repeat until a single
            hash remains: the <strong>root</strong>. If a level has an odd number of hashes, the
            last one is paired with itself.
          </p>
          <p>
            The root depends on every leaf. Edit any item below and the hashes along its path to the
            root change, while the rest of the tree stays the same.
          </p>
        </Lesson>
        <Callout kind="note" title="Leaves and pairs are hashed differently">
          Here a leaf is hashed with a <code>00</code> byte in front and a pair with <code>01</code>
          . That small prefix stops an attacker from passing off an inner node as if it were a leaf.
        </Callout>
        <MerkleTreeBuilder />
      </Section>

      <Section id="proof" kicker="Proving membership" title="A short proof for a long list">
        <Subheading>Showing that one item is in the tree</Subheading>
        <Lesson>
          <p>
            Suppose you know only the root and someone claims item 6 is in the tree. They do not
            need to send you all eight items. They send item 6 plus one hash per level: its{' '}
            <strong>sibling</strong> at each step up. You hash the item, combine it with the first
            sibling, then the next, and so on. If you arrive at the root you already trusted, the
            item was in the tree.
          </p>
          <p>
            Try tampering with the item. A single added character gives a different leaf hash, so
            every step after it differs and the proof lands somewhere other than the root. Then drag
            the second slider: the proof grows by one hash each time the tree doubles in size.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="Logarithmic, not linear">
          A tree of a million items needs only about 20 hashes (640 bytes) to prove one of them.
          This is how a phone can check that one file belongs to a huge collection without
          downloading all of it.
        </Callout>
        <MerkleProofDemo />
      </Section>

      <Section id="next" kicker="Where this goes" title="A fingerprint for a whole collection">
        <Lesson>
          <p>
            Software downloads, version-control histories and certificate logs all summarise huge
            collections by a single Merkle root. That is the last primitive. Next we turn to proving
            identity: public and private keys.
          </p>
        </Lesson>
      </Section>
    </ChapterLayout>
  )
}
