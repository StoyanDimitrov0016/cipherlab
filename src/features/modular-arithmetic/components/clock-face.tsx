interface ClockFaceProps {
  readonly modulus: number
  /** Where the first number sits on the clock. */
  readonly start: number
  /** Where we end up after the operation. */
  readonly result: number
}

const SIZE = 260
const CENTRE = SIZE / 2
const RADIUS = 92

function positionOf(value: number, modulus: number, radius: number) {
  const angle = (value / modulus) * 2 * Math.PI - Math.PI / 2
  // Rounded: server and browser can differ in the last digit of sin/cos, which breaks hydration.
  return {
    x: Number((CENTRE + radius * Math.cos(angle)).toFixed(2)),
    y: Number((CENTRE + radius * Math.sin(angle)).toFixed(2)),
  }
}

/** A clock with `modulus` positions; the start is teal, the result amber. */
export function ClockFace({ modulus, start, result }: ClockFaceProps) {
  return (
    <svg
      role="img"
      aria-label={`A clock with ${modulus} positions. Start at ${start}, land on ${result}.`}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="mx-auto w-full max-w-[260px]"
    >
      <circle cx={CENTRE} cy={CENTRE} r={RADIUS} fill="none" stroke="var(--border)" />
      {Array.from({ length: modulus }, (_, i) => {
        const dot = positionOf(i, modulus, RADIUS)
        const label = positionOf(i, modulus, RADIUS + 20)
        const fill =
          i === result ? 'var(--signal)' : i === start ? 'var(--primary)' : 'var(--bit-off)'
        return (
          // oxlint-disable-next-line react/no-array-index-key -- clock position is the identity
          <g key={i}>
            <circle cx={dot.x} cy={dot.y} r={i === start || i === result ? 8 : 5} fill={fill} />
            <text
              x={label.x}
              y={label.y}
              textAnchor="middle"
              dominantBaseline="central"
              className={`font-mono text-[11px] ${i === start || i === result ? 'fill-foreground' : 'fill-muted-foreground'}`}
            >
              {i}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
