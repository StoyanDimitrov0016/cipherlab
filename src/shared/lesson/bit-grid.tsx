import { toBits } from '@/shared/crypto/bytes'

interface BitGridProps {
  readonly bytes: Uint8Array
  /** When given, bits that differ from this are drawn in the signal colour. */
  readonly reference?: Uint8Array
  readonly label: string
}

const COLS = 32
const CELL = 10
const GAP = 3
const STEP = CELL + GAP

/** A digest drawn as a grid of bits. 1 = teal, 0 = empty, changed = amber. Pair with <BitLegend />. */
export function BitGrid({ bytes, reference, label }: BitGridProps) {
  const bits = toBits(bytes)
  const ref = reference ? toBits(reference) : null
  const rows = Math.ceil(bits.length / COLS)
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${COLS * STEP - GAP} ${rows * STEP - GAP}`}
      className="w-full"
    >
      {bits.map((on, i) => {
        const changed = ref !== null && ref[i] !== on
        const fill = changed ? 'var(--signal)' : on ? 'var(--primary)' : 'var(--bit-off)'
        return (
          <rect
            // oxlint-disable-next-line react/no-array-index-key -- bit position is the identity
            key={i}
            x={(i % COLS) * STEP}
            y={Math.floor(i / COLS) * STEP}
            width={CELL}
            height={CELL}
            rx={2}
            fill={fill}
            stroke={on || changed ? 'none' : 'var(--border)'}
            strokeWidth={1}
            opacity={changed && !on ? 0.45 : 1}
          />
        )
      })}
    </svg>
  )
}
