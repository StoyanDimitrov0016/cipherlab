import { mod, modInverse } from '@/shared/math/modular'

/** The short Weierstrass curve y² = x³ + ax + b over the integers modulo a prime p. */
export interface Curve {
  readonly p: bigint
  readonly a: bigint
  readonly b: bigint
}

export interface AffinePoint {
  readonly x: bigint
  readonly y: bigint
}

/** `null` is the point at infinity: the "zero" of the group. */
export type Point = AffinePoint | null

export interface AdditionWorking {
  readonly kind: 'doubling' | 'addition' | 'inverse' | 'identity'
  /** The slope of the line through the two points (or the tangent, when doubling). */
  readonly slope: bigint | null
  readonly result: Point
}

/** Adds two points, reporting which rule applied and the slope used. */
export function addWithWorking(curve: Curve, p1: Point, p2: Point): AdditionWorking {
  const { p, a } = curve
  if (p1 === null) return { kind: 'identity', slope: null, result: p2 }
  if (p2 === null) return { kind: 'identity', slope: null, result: p1 }
  if (p1.x === p2.x && mod(p1.y + p2.y, p) === 0n) {
    return { kind: 'inverse', slope: null, result: null }
  }
  const doubling = p1.x === p2.x
  const slope = doubling
    ? mod((3n * p1.x * p1.x + a) * modInverse(2n * p1.y, p), p)
    : mod((p2.y - p1.y) * modInverse(p2.x - p1.x, p), p)
  const x = mod(slope * slope - p1.x - p2.x, p)
  const y = mod(slope * (p1.x - x) - p1.y, p)
  return { kind: doubling ? 'doubling' : 'addition', slope, result: { x, y } }
}

export function add(curve: Curve, p1: Point, p2: Point): Point {
  return addWithWorking(curve, p1, p2).result
}

/** k·P by double-and-add: about log₂(k) doublings and at most as many additions. */
export function multiply(curve: Curve, k: bigint, point: Point): Point {
  let result: Point = null
  let addend = point
  let rest = k
  while (rest > 0n) {
    if (rest & 1n) result = add(curve, result, addend)
    addend = add(curve, addend, addend)
    rest >>= 1n
  }
  return result
}

export interface MultiplyStep {
  /** Which bit of k this step handled, from the top. */
  readonly bit: 0 | 1
  /** The running total after doubling, and after adding P if the bit was 1. */
  readonly afterDouble: Point
  readonly afterAdd: Point
}

/** Left-to-right double-and-add, recording every intermediate point. */
export function multiplyTrace(curve: Curve, k: bigint, point: Point): MultiplyStep[] {
  const bits = k.toString(2)
  const steps: MultiplyStep[] = []
  let acc: Point = null
  for (const ch of bits) {
    const afterDouble = add(curve, acc, acc)
    const bit = ch === '1' ? 1 : 0
    acc = bit === 1 ? add(curve, afterDouble, point) : afterDouble
    steps.push({ bit, afterDouble, afterAdd: acc })
  }
  return steps
}

/** Every affine point of a small curve, by trying each x and y. Only for toy primes. */
export function enumeratePoints(curve: Curve): AffinePoint[] {
  const p = Number(curve.p)
  const squareRoots = new Map<number, number[]>()
  for (let y = 0; y < p; y++) {
    const sq = (y * y) % p
    squareRoots.set(sq, [...(squareRoots.get(sq) ?? []), y])
  }
  const points: AffinePoint[] = []
  for (let x = 0; x < p; x++) {
    const rhs = Number(mod(BigInt(x) ** 3n + curve.a * BigInt(x) + curve.b, curve.p))
    for (const y of squareRoots.get(rhs) ?? []) points.push({ x: BigInt(x), y: BigInt(y) })
  }
  return points
}

/** Order of a point on a small curve: how many steps until k·P returns to infinity. */
export function pointOrder(curve: Curve, point: AffinePoint): number {
  let acc: Point = point
  let order = 1
  while (acc !== null) {
    acc = add(curve, acc, point)
    order++
  }
  return order
}
