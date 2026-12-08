import { usePointAddition } from '../hooks/use-point-addition'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { type PlotDot, PointPlot } from './point-plot'

export function PointAddition() {
  const {
    p,
    primeIndex,
    setPrimeIndex,
    selecting,
    setSelecting,
    select,
    first,
    second,
    working,
    points,
  } = usePointAddition()
  const sum = working.result
  const dots: PlotDot[] = [
    ...points.map((pt) => ({ x: Number(pt.x), y: Number(pt.y), kind: 'point' as const })),
    { x: Number(first.x), y: Number(first.y), kind: 'first' },
    { x: Number(second.x), y: Number(second.y), kind: 'second' },
    ...(sum === null ? [] : [{ x: Number(sum.x), y: Number(sum.y), kind: 'result' as const }]),
  ]
  const { kind, slope } = working
  const [x1, y1, x2, y2] = [first.x, first.y, second.x, second.y].map(String)

  return (
    <Widget label="Adding two points modulo p">
      <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <LabeledSlider
          id="add-prime"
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
        <div>
          <p className="mb-2 text-sm text-muted-foreground">Clicking the plot moves point…</p>
          <ToggleGroup
            type="single"
            variant="outline"
            value={selecting}
            onValueChange={(v) => (v === 'first' || v === 'second') && setSelecting(v)}
          >
            <ToggleGroupItem value="first">P</ToggleGroupItem>
            <ToggleGroupItem value="second">Q</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      <div className="mt-6">
        <PointPlot
          p={p}
          dots={dots}
          showCurve={false}
          showDots
          label={`Adding two points of y² = x³ + 7 modulo ${p}`}
          onSelect={select}
        />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="text-primary">Teal</span> = P and Q (click a dot to move the selected one);{' '}
        <span className="text-signal">amber</span> = P + Q
      </p>
      <div className="mt-6 min-h-40 border-t pt-6 font-mono text-sm leading-7">
        <p>
          P = ({x1}, {y1}) and Q = ({x2}, {y2})
        </p>
        {kind === 'inverse' && (
          <p className="text-muted-foreground">
            Same x, opposite y: Q is the mirror image of P, so P + Q is the point at infinity (the
            curve's zero). No dot.
          </p>
        )}
        {(kind === 'addition' || kind === 'doubling') && slope !== null && sum !== null && (
          <>
            <p className="text-muted-foreground">
              {kind === 'doubling'
                ? `Same point twice (doubling): slope λ = (3·${x1}² + 0) / (2·${y1}) mod ${p}`
                : `Slope λ = (${y2} − ${y1}) / (${x2} − ${x1}) mod ${p}`}{' '}
              = <span className="text-foreground">{slope.toString()}</span>
            </p>
            <p className="text-muted-foreground">
              x₃ = λ² − x₁ − x₂ mod {p} = <span className="text-signal">{sum.x.toString()}</span>
            </p>
            <p className="text-muted-foreground">
              y₃ = λ(x₁ − x₃) − y₁ mod {p} = <span className="text-signal">{sum.y.toString()}</span>
            </p>
            <p>
              P + Q = (<span className="text-signal">{sum.x.toString()}</span>,{' '}
              <span className="text-signal">{sum.y.toString()}</span>)
            </p>
          </>
        )}
      </div>
    </Widget>
  )
}
