import { HashText } from './hash-text'

interface HexDiffProps {
  readonly hex: string
  /** Characters that differ from this string are highlighted. */
  readonly against?: string
}

export function HexDiff({ hex, against }: HexDiffProps) {
  return (
    <HashText>
      {Array.from(hex).map((ch, i) => (
        <span
          // oxlint-disable-next-line react/no-array-index-key -- position is the identity
          key={i}
          className={
            against !== undefined && against[i] !== ch
              ? 'text-signal underline decoration-signal/60 underline-offset-4'
              : 'text-foreground/90'
          }
        >
          {ch}
        </span>
      ))}
    </HashText>
  )
}
