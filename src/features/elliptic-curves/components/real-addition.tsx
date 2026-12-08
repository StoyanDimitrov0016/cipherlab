import { defineChart, dot, lineY } from '@tanstack/charts'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { REAL_X_MAX, REAL_X_MIN, useRealAddition } from '../hooks/use-real-addition'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'

const Y_LIMIT = 10

interface BranchToggleProps {
  readonly upper: boolean
  readonly onChange: (upper: boolean) => void
}

function BranchToggle({ upper, onChange }: BranchToggleProps) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      value={upper ? 'upper' : 'lower'}
      onValueChange={(v) => v !== '' && onChange(v === 'upper')}
    >
      <ToggleGroupItem value="upper">Upper branch</ToggleGroupItem>
      <ToggleGroupItem value="lower">Lower branch</ToggleGroupItem>
    </ToggleGroup>
  )
}

function f(n: number) {
  return n.toFixed(2)
}

export function RealAddition() {
  const {
    x1,
    setX1,
    x2,
    setX2,
    upper1,
    setUpper1,
    upper2,
    setUpper2,
    vertical,
    addition,
    upperBranch,
    lowerBranch,
  } = useRealAddition()

  const chord =
    addition === null
      ? []
      : [REAL_X_MIN - 0.3, REAL_X_MAX + 0.3].map((x) => ({
          x,
          y: addition.p.y + addition.slope * (x - addition.p.x),
        }))
  const reflection = addition === null ? [] : [addition.third, addition.sum]
  const definition = defineChart({
    marks: [
      lineY(upperBranch, { x: 'x', y: 'y', stroke: 'var(--muted-foreground)', strokeWidth: 1.5 }),
      lineY(lowerBranch, { x: 'x', y: 'y', stroke: 'var(--muted-foreground)', strokeWidth: 1.5 }),
      lineY(chord, {
        x: 'x',
        y: 'y',
        stroke: 'var(--primary)',
        strokeOpacity: 0.7,
        strokeDasharray: '5 4',
      }),
      lineY(reflection, {
        x: 'x',
        y: 'y',
        stroke: 'var(--signal)',
        strokeOpacity: 0.7,
        strokeDasharray: '2 3',
      }),
      dot(addition === null ? [] : [addition.third], {
        x: 'x',
        y: 'y',
        fill: 'var(--muted-foreground)',
        r: 5,
      }),
      dot(addition === null ? [] : [addition.p, addition.q], {
        x: 'x',
        y: 'y',
        fill: 'var(--primary)',
        r: 7,
      }),
      dot(addition === null ? [] : [addition.sum], { x: 'x', y: 'y', fill: 'var(--signal)', r: 7 }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([REAL_X_MIN - 0.3, REAL_X_MAX + 0.3]),
        grid: { strokeOpacity: 0.08 },
      },
      y: { scale: scaleLinear().domain([-Y_LIMIT, Y_LIMIT]), grid: { strokeOpacity: 0.08 } },
    },
  })

  return (
    <Widget label="Adding two points on the smooth curve">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-3">
          <LabeledSlider
            id="real-x1"
            label={
              <>
                Point P at x = <span className="font-mono text-foreground">{f(x1)}</span>
              </>
            }
            min={REAL_X_MIN}
            max={REAL_X_MAX}
            step={0.05}
            value={x1}
            onChange={setX1}
          />
          <BranchToggle upper={upper1} onChange={setUpper1} />
        </div>
        <div className="grid gap-3">
          <LabeledSlider
            id="real-x2"
            label={
              <>
                Point Q at x = <span className="font-mono text-foreground">{f(x2)}</span>
              </>
            }
            min={REAL_X_MIN}
            max={REAL_X_MAX}
            step={0.05}
            value={x2}
            onChange={setX2}
          />
          <BranchToggle upper={upper2} onChange={setUpper2} />
        </div>
      </div>
      <div className="mt-6">
        <Chart
          definition={definition}
          height={380}
          initialWidth={900}
          ariaLabel="Chord and tangent rule on the curve y² = x³ + 7"
        />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="text-primary">Teal</span> = P and Q and the line through them · grey =
        where the line meets the curve again · <span className="text-signal">amber</span> = P + Q,
        that grey point flipped over the x axis
      </p>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-3">
        {vertical || addition === null ? (
          <p className="col-span-full min-h-[3.5rem] text-sm text-muted-foreground">
            P and Q are mirror images: the line between them is vertical and never meets the curve
            again. Their sum is the <strong className="text-foreground">point at infinity</strong>,
            the curve's zero.
          </p>
        ) : (
          <>
            <Stat
              label={addition.doubling ? 'Tangent slope' : 'Line slope'}
              value={f(addition.slope)}
            />
            <Stat
              label="Third crossing"
              value={`(${f(addition.third.x)}, ${f(addition.third.y)})`}
            />
            <Stat
              label="P + Q"
              value={`(${f(addition.sum.x)}, ${f(addition.sum.y)})`}
              tone="signal"
            />
          </>
        )}
      </div>
    </Widget>
  )
}
