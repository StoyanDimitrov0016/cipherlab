/** The curve y² = x³ + 7 over the ordinary real numbers, for drawing the chord-and-tangent rule. */

export interface RealPoint {
  readonly x: number
  readonly y: number
}

export function realY(x: number): number {
  return Math.sqrt(x ** 3 + 7)
}

export interface RealAddition {
  readonly p: RealPoint
  readonly q: RealPoint
  readonly slope: number
  /** Where the line through P and Q meets the curve a third time. */
  readonly third: RealPoint
  /** P + Q: that third point reflected over the x axis. */
  readonly sum: RealPoint
  readonly doubling: boolean
}

/** Adds the point at x1 and the point at x2 (each on the upper or lower branch). */
export function addOnRealCurve(
  x1: number,
  upper1: boolean,
  x2: number,
  upper2: boolean,
): RealAddition {
  const p = { x: x1, y: upper1 ? realY(x1) : -realY(x1) }
  const q = { x: x2, y: upper2 ? realY(x2) : -realY(x2) }
  const doubling = p.x === q.x && p.y === q.y
  const slope = doubling ? (3 * p.x * p.x) / (2 * p.y) : (q.y - p.y) / (q.x - p.x)
  const x3 = slope * slope - p.x - q.x
  const y3 = slope * (p.x - x3) - p.y
  return { p, q, slope, third: { x: x3, y: -y3 }, sum: { x: x3, y: y3 }, doubling }
}
