import { useModularPowers } from '../hooks/use-modular-powers'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { Histogram } from '@/shared/lesson/histogram'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'

export function ModularPowers() {
  const { p, primeIndex, setPrimeIndex, g, setG, x, setX, y, powers, order, tries } =
    useModularPowers()
  return (
    <Widget label="Powers modulo a prime">
      <div className="grid gap-6 sm:grid-cols-3">
        <LabeledSlider
          id="pow-p"
          label={
            <>
              Prime p: <span className="font-mono text-foreground">{p}</span>
            </>
          }
          min={0}
          max={SMALL_PRIMES.length - 1}
          value={primeIndex}
          onChange={setPrimeIndex}
        />
        <LabeledSlider
          id="pow-g"
          label={
            <>
              Base g: <span className="font-mono text-foreground">{g}</span>
            </>
          }
          min={2}
          max={p - 1}
          value={g}
          onChange={setG}
        />
        <LabeledSlider
          id="pow-x"
          label={
            <>
              Exponent x: <span className="font-mono text-foreground">{x}</span>
            </>
          }
          min={1}
          max={p - 1}
          value={x}
          onChange={setX}
        />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        The bars are g¹, g², g³ … g^(p−1), each reduced mod {p}. Tall and short bars alternate with
        no pattern you could extrapolate.
      </p>
      <div className="mt-2">
        <Histogram
          counts={powers}
          label={`Powers of ${g} modulo ${p}`}
          xLabels={['g¹', `g^${p - 1}`]}
        />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
        <Stat label={`${g}^${x} mod ${p}`} value={String(y)} />
        <Stat label="Steps to compute it" value={`~${Math.ceil(Math.log2(x + 1))}`} />
        <Stat label="Steps to undo it by trial" value={tries === null ? '–' : String(tries)} />
        <Stat label="Values visited" value={`${order} of ${p - 1}`} />
      </div>
    </Widget>
  )
}
