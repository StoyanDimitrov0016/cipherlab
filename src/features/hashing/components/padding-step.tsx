import type { PaddingInfo } from '@/shared/crypto/sha256'
import { classifyPaddedBytes, type PaddedByteKind } from '../lib/walkthrough-layout'
import { WalkthroughStep } from './walkthrough-step'

interface PaddingStepProps {
  readonly padded: Uint8Array
  readonly padding: PaddingInfo
}

const KIND_STYLE: Record<PaddedByteKind, string> = {
  message: 'text-foreground',
  marker: 'text-signal',
  zero: 'text-muted-foreground/60',
  length: 'text-primary',
}

export function PaddingStep({ padded, padding }: PaddingStepProps) {
  const cells = classifyPaddedBytes(padded, padding.messageLength)
  return (
    <WalkthroughStep
      number={1}
      title="Pad the message to whole 64-byte blocks"
      dataLabel="Your padded message, byte by byte"
      why={
        <>
          <p>
            SHA-256 only knows how to chew through blocks of exactly 64 bytes. Your message almost
            never fits, so it is stretched in a fixed, reversible way: first a single{' '}
            <span className="text-signal">0x80</span> byte (a 1 bit followed by zeros) to say "the
            message ends here", then zero bytes as filler.
          </p>
          <p>
            The last 8 bytes store the original length in bits. That detail matters: without it,
            "abc" and "abc" followed by some zeros could pad to the same block and collide for free.
            Anything over 55 bytes no longer fits in one block and gets a second one; the dice above
            has a message that does.
          </p>
        </>
      }
    >
      <p className="font-mono text-xs leading-6">
        {cells.map((c, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- byte position is the identity
          <span key={i} className={`${KIND_STYLE[c.kind]} mr-1.5 inline-block`}>
            {c.hex}
          </span>
        ))}
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        <span className="text-foreground">white</span> = your {padding.messageLength} byte
        {padding.messageLength === 1 ? '' : 's'} · <span className="text-signal">amber</span> = the
        0x80 marker · <span className="text-muted-foreground/60">grey</span> = {padding.zeroBytes}{' '}
        zero byte{padding.zeroBytes === 1 ? '' : 's'} · <span className="text-primary">teal</span> =
        length in bits ({padding.lengthBits.toString()})
      </p>
    </WalkthroughStep>
  )
}
