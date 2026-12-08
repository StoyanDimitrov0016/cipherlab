import { useCurveExplorer } from '../hooks/use-curve-explorer'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { PointPlot } from './point-plot'

export function CurveExplorer() {
  const { p, primeIndex, setPrimeIndex, layers, setLayers, pointCount, dots } = useCurveExplorer()
  return (
    <Widget label="The curve y² = x³ + 7 on a clock of size p">
      <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <LabeledSlider
          id="curve-prime"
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
        <ToggleGroup type="multiple" variant="outline" value={layers} onValueChange={setLayers}>
          <ToggleGroupItem value="curve">Smooth curve</ToggleGroupItem>
          <ToggleGroupItem value="dots">Dots mod p</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="mt-6">
        <PointPlot
          p={p}
          dots={dots}
          showCurve={layers.includes('curve')}
          showDots={layers.includes('dots')}
          label={`The ${pointCount - 1} points of y² = x³ + 7 modulo ${p}`}
        />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="text-signal">Amber</span> = the smooth curve, where it fits ·{' '}
        <span className="text-foreground">grey dots</span> = the actual points modulo {p}
      </p>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-3">
        <Stat label="Points on the curve" value={String(pointCount)} />
        <Stat label="Of the possible (x, y) pairs" value={(p * p).toLocaleString()} />
        <Stat label="Mirror line" value={`y = ${(p / 2).toFixed(1)}`} />
      </div>
    </Widget>
  )
}
