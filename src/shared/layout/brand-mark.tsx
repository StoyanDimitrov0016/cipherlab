interface BrandMarkProps {
  readonly className?: string
}

/**
 * A "C" drawn as a 3 by 3 grid of bits, with the one bit missing from its opening flipped.
 * Teal is the brand and a 1 bit; amber is the single bit that changed. It is the idea of
 * the whole course in a glyph, and the same drawing as public/favicon.svg.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg viewBox="5 5 22 22" aria-hidden className={className}>
      <g className="fill-primary">
        <rect x="5" y="5" width="6" height="6" rx="1.2" />
        <rect x="13" y="5" width="6" height="6" rx="1.2" />
        <rect x="21" y="5" width="6" height="6" rx="1.2" />
        <rect x="5" y="13" width="6" height="6" rx="1.2" />
        <rect x="5" y="21" width="6" height="6" rx="1.2" />
        <rect x="13" y="21" width="6" height="6" rx="1.2" />
        <rect x="21" y="21" width="6" height="6" rx="1.2" />
      </g>
      <rect x="21" y="13" width="6" height="6" rx="1.2" className="fill-signal" />
    </svg>
  )
}
