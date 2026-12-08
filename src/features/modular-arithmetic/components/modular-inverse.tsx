import { useModularInverse } from '../hooks/use-modular-inverse'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'

export function ModularInverse() {
  const { modulus, setModulus, a, setA, working } = useModularInverse()
  return (
    <Widget label="Finding a modular inverse">
      <div className="grid gap-6 sm:grid-cols-2">
        <LabeledSlider
          id="inv-a"
          label={
            <>
              The number a: <span className="font-mono text-foreground">{a}</span>
            </>
          }
          min={1}
          max={200}
          value={a}
          onChange={setA}
        />
        <LabeledSlider
          id="inv-n"
          label={
            <>
              The modulus n: <span className="font-mono text-foreground">{modulus}</span>
            </>
          }
          min={2}
          max={200}
          value={modulus}
          onChange={setModulus}
        />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
        <Stat label="gcd(a, n)" value={working.gcd.toString()} />
        <Stat
          label={`Inverse of ${a} mod ${modulus}`}
          value={working.inverse === null ? 'none' : working.inverse.toString()}
          tone="signal"
        />
        <Stat
          label="Check"
          value={
            working.inverse === null
              ? '–'
              : `${a} × ${working.inverse} mod ${modulus} = ${(BigInt(a) * working.inverse) % BigInt(modulus)}`
          }
        />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        The working (extended Euclidean algorithm): each row divides the last two remainders.
      </p>
      <ol className="mt-2 grid gap-1 font-mono text-xs text-muted-foreground">
        {working.steps.map((step, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- row position is the identity
          <li key={i}>
            quotient {step.quotient.toString()} → remainder{' '}
            <span className="text-foreground">{step.remainder.toString()}</span>
          </li>
        ))}
      </ol>
    </Widget>
  )
}
