import { nibbleBits } from '@/shared/crypto/bytes'
import { cn } from 'cn'

interface HexBitsExplainerProps {
  /** A digest in hex; its first two characters are used as the worked example. */
  readonly hex: string
}

interface NibbleProps {
  readonly char: string
}

function Nibble({ char }: NibbleProps) {
  const bits = nibbleBits(char)
  return (
    <span className="inline-flex items-center gap-2">
      <span className="font-mono text-base font-semibold text-foreground">{char}</span>
      <span aria-hidden>=</span>
      <span aria-hidden className="inline-flex gap-1">
        {bits.map((on, i) => (
          <span
            // oxlint-disable-next-line react/no-array-index-key -- bit position is the identity
            key={i}
            className={cn(
              'size-3.5 rounded-[3px]',
              on ? 'bg-primary' : 'bg-bit-off ring-1 ring-border',
            )}
          />
        ))}
      </span>
      <span className="font-mono text-xs">{bits.map(Number).join('')}</span>
    </span>
  )
}

/** Bridges the two ways a digest is shown: hex characters and bit squares. */
export function HexBitsExplainer({ hex }: HexBitsExplainerProps) {
  return (
    <div className="mt-6 max-w-[66ch] text-sm leading-6 text-muted-foreground">
      <p>
        <strong className="font-semibold text-foreground">Two views of the same 256 bits.</strong>{' '}
        The text is <em>hexadecimal</em> (base 16): digits <code>0–9</code> then <code>a–f</code>,
        so one character packs in exactly <strong className="text-foreground">4 bits</strong>. 64
        characters × 4 bits = 256 bits, which is the grid on the right (32 squares per row, 8 rows,
        read left to right).
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span>Your digest starts with:</span>
        <Nibble char={hex[0]} />
        <Nibble char={hex[1]} />
      </p>
    </div>
  )
}
