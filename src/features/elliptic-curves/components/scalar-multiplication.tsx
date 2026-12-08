import { useScalarMultiplication } from '../hooks/use-scalar-multiplication'
import type { Point } from '@/shared/crypto/elliptic-curve'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { type PlotDot, PointPlot } from './point-plot'

function describe(point: Point): string {
  return point === null ? '∞' : `(${point.x}, ${point.y})`
}

export function ScalarMultiplication() {
  const { p, primeIndex, setPrimeIndex, k, setK, group, multiples, result, trace } =
    useScalarMultiplication()
  const dots: PlotDot[] = [
    ...group.points.map((pt) => ({ x: Number(pt.x), y: Number(pt.y), kind: 'point' as const })),
    ...multiples.flatMap((pt) =>
      pt === null ? [] : [{ x: Number(pt.x), y: Number(pt.y), kind: 'trail' as const }],
    ),
    { x: Number(group.generator.x), y: Number(group.generator.y), kind: 'first' },
    ...(result === null
      ? []
      : [{ x: Number(result.x), y: Number(result.y), kind: 'result' as const }]),
  ]
  const doublings = trace.length - 1
  const additions = trace.slice(1).filter((s) => s.bit === 1).length

  return (
    <Widget label="Multiplying a point by a number">
      <div className="grid gap-6 sm:grid-cols-2">
        <LabeledSlider
          id="mul-prime"
          label={
            <>
              Modulus p = <span className="font-mono text-foreground">{p}</span>
            </>
          }
          min={0}
          max={SMALL_PRIMES.length - 1}
          value={primeIndex}
          onChange={setPrimeIndex}
        />
        <LabeledSlider
          id="mul-k"
          label={
            <>
              Multiplier k = <span className="font-mono text-foreground">{k}</span> (of{' '}
              {group.order})
            </>
          }
          min={1}
          max={group.order}
          value={k}
          onChange={setK}
        />
      </div>
      <div className="mt-6">
        <PointPlot
          p={p}
          dots={dots}
          showCurve={false}
          showDots
          label={`The multiples of G on y² = x³ + 7 modulo ${p}`}
        />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="text-primary">Teal, large</span> = the generator G · small teal = G, 2G, 3G
        … up to k · <span className="text-signal">amber</span> = k·G
      </p>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
        <Stat label="G" value={describe(group.generator)} />
        <Stat label={`${k} × G`} value={describe(result)} />
        <Stat label="k in binary" value={k.toString(2)} />
        <Stat label="Work: doublings + additions" value={`${doublings} + ${additions}`} />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Double-and-add, step by step (read the bits of k from the left):
      </p>
      <ol className="mt-2 grid gap-1 font-mono text-xs text-muted-foreground">
        {trace.map((step, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- step number is the identity
          <li key={i}>
            {i === 0
              ? `bit ${step.bit}: start at G → ${describe(step.afterAdd)}`
              : `bit ${step.bit}: double → ${describe(step.afterDouble)}${step.bit === 1 ? `, then add G → ${describe(step.afterAdd)}` : ''}`}
          </li>
        ))}
      </ol>
    </Widget>
  )
}
