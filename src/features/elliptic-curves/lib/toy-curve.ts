import {
  type AffinePoint,
  type Curve,
  enumeratePoints,
  pointOrder,
} from '@/shared/crypto/elliptic-curve'

/** The same equation Bitcoin uses, y² = x³ + 7, but over a tiny prime so every point can be seen. */
export function toyCurve(p: number): Curve {
  return { p: BigInt(p), a: 0n, b: 7n }
}

export interface ToyGroup {
  readonly curve: Curve
  readonly points: readonly AffinePoint[]
  /** A point whose multiples visit as many points as possible. */
  readonly generator: AffinePoint
  readonly order: number
}

export function toyGroup(p: number): ToyGroup {
  const curve = toyCurve(p)
  const points = enumeratePoints(curve)
  let generator = points[0]
  let order = 0
  for (const point of points) {
    const candidate = pointOrder(curve, point)
    if (candidate > order) {
      order = candidate
      generator = point
    }
  }
  return { curve, points, generator, order }
}

export interface CurveSample {
  readonly x: number
  readonly y: number
}

/**
 * The smooth real curve y² = x³ + 7, drawn into the p × p square: the upper branch as is, the lower
 * branch wrapped up by p (because −y ≡ p − y). Only the part that fits inside the square.
 */
export function smoothCurveInSquare(p: number): { upper: CurveSample[]; lower: CurveSample[] } {
  const upper: CurveSample[] = []
  const lower: CurveSample[] = []
  for (let x = 0; x <= p; x += 0.25) {
    const y = Math.sqrt(x ** 3 + 7)
    if (y <= p) upper.push({ x, y })
    if (p - y >= 0) lower.push({ x, y: p - y })
  }
  return { upper, lower }
}
