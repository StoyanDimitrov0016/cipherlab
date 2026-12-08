import { BlockChain } from './components/block-chain'
import { ProofOfWork } from './components/proof-of-work'
import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'

export function BlocksPage() {
  return (
    <ChapterLayout chapter="/blocks">
      <Lesson>
        <p>
          Transactions are valid or not, but who decides the order in which they happened? Without
          an order, the same coin could be spent twice in two different histories. Bitcoin's answer
          is the blockchain: transactions are gathered into blocks, and each block is welded to the
          one before it with a hash. This last chapter combines a Merkle tree, a hash and a search
          that is deliberately expensive.
        </p>
      </Lesson>

      <Section id="pow" kicker="Making history expensive" title="Proof of work">
        <Subheading>A lottery with no shortcuts</Subheading>
        <Lesson>
          <p>
            Anyone can propose the next block, so there must be a cost to doing so. The rule: the
            block's hash has to begin with a required number of zeros. Because a hash is
            unpredictable (chapter 1), the only way to find one is to change a counter called the{' '}
            <strong>nonce</strong> and try again, over and over. Each extra zero multiplies the
            expected work by 16. Verifying a winner takes one hash.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="Hard to find, trivial to check">
          This asymmetry is the whole idea: the work is expensive to produce but instantly checked
          by everyone else. Real Bitcoin needs around 19 leading zero hex digits, so miners compute
          billions of billions of hashes per second.
        </Callout>
        <ProofOfWork />
      </Section>

      <Section id="chain" kicker="Welding blocks together" title="Why history cannot be rewritten">
        <Subheading>Each block commits to the one before it</Subheading>
        <Lesson>
          <p>
            A block's header holds the hash of the previous block, the Merkle root of its
            transactions (chapter 5), and a nonce. The block's own hash covers all three. So
            changing one transaction changes the root, which changes the block's hash, which no
            longer meets the target and also breaks the next block, because that one embeds the old
            hash.
          </p>
          <p>
            Edit a transaction below. That block and everything after it turns invalid. To forge
            history you must redo the work for that block and every later one, faster than the
            honest network keeps adding new blocks. That is why a payment buried under many blocks
            is, in practice, permanent. The widget mines at 3 zeros so it finishes instantly.
          </p>
        </Lesson>
        <BlockChain />
      </Section>

      <Section id="conclusion" kicker="Putting it together" title="What you have built">
        <Lesson>
          <p>
            Follow a payment end to end. Keys and addresses (chapters 6 and 9) say who owns what.
            Signatures (chapter 7) authorise a spend, and the transaction rules (chapter 10) check
            it. Merkle trees (chapter 5) summarise a block's transactions in one hash, and proof of
            work (this chapter) orders the blocks so no one can quietly rewrite the past. Every
            piece is a primitive you operated by hand earlier in the course.
          </p>
        </Lesson>
      </Section>
    </ChapterLayout>
  )
}
