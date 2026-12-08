import { toHex, word } from '@/shared/crypto/bytes'
import type { BlockTrace } from '@/shared/crypto/sha256'
import { HashText } from '@/shared/lesson/hash-text'
import { WalkthroughStep } from './walkthrough-step'

interface FinishStepProps {
  readonly block: BlockTrace
  readonly digest: Uint8Array
  readonly isLastBlock: boolean
}

export function FinishStep({ block, digest, isLastBlock }: FinishStepProps) {
  return (
    <WalkthroughStep
      number={4}
      title="Add back, then read off the digest"
      dataLabel="Registers in, registers out"
      why={
        <>
          <p>
            The scrambled state is not the answer yet. After round 64 the eight registers are{' '}
            <em>added</em> to the values they had when this block started. That feed-forward
            addition is what makes the whole thing one-way: the rounds on their own could be run
            backwards, but once the start state is mixed back in, you cannot tell which part was
            which.
          </p>
          <p>
            {isLastBlock
              ? 'This was the last block, so the eight registers, written side by side, are the 256-bit digest.'
              : 'More blocks follow, so this result becomes the starting registers for the next block. Chaining blocks like this is how a gigabyte file gets the same 32-byte fingerprint size.'}
          </p>
        </>
      }
    >
      <p className="font-mono text-xs text-muted-foreground">
        in: {block.before.map(word).join(' ')}
      </p>
      <p className="mt-1 font-mono text-xs text-foreground">
        out: {block.after.map(word).join(' ')}
      </p>
      {isLastBlock && <HashText className="mt-4 text-primary">{toHex(digest)}</HashText>}
    </WalkthroughStep>
  )
}
