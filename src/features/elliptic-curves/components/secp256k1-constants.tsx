import { SECP256K1, SECP256K1_G, SECP256K1_ORDER } from '@/shared/crypto/secp256k1'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'

const ROWS: readonly (readonly [string, string])[] = [
  ['Curve', 'y² = x³ + 7'],
  ['Prime p (the clock size)', SECP256K1.p.toString(16)],
  ['Generator G · x', SECP256K1_G.x.toString(16)],
  ['Generator G · y', SECP256K1_G.y.toString(16)],
  ['Order n (how many multiples before ∞)', SECP256K1_ORDER.toString(16)],
]

/** The real parameters, taken from the same constants the code in later chapters runs on. */
export function Secp256k1Constants() {
  return (
    <dl className="mt-8 grid gap-4 rounded-xl border p-5">
      {ROWS.map(([name, value]) => (
        <div key={name}>
          <dt>
            <Caption>{name}</Caption>
          </dt>
          <dd>
            <HashText className="mt-1 text-foreground/90">{value}</HashText>
          </dd>
        </div>
      ))}
    </dl>
  )
}
