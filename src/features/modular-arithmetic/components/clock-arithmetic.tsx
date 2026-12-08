import { useClockArithmetic } from '../hooks/use-clock-arithmetic'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { ClockFace } from './clock-face'

export function ClockArithmetic() {
  const { modulus, setModulus, a, setA, b, setB, operation, setOperation, exact, start, result } =
    useClockArithmetic()
  const symbol = operation === 'add' ? '+' : '×'
  return (
    <Widget label="Clock arithmetic">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div className="grid gap-6">
          <LabeledSlider
            id="clock-modulus"
            label={
              <>
                The clock has <span className="font-mono text-foreground">{modulus}</span> positions
                (the <em>modulus</em>)
              </>
            }
            min={2}
            max={24}
            value={modulus}
            onChange={setModulus}
          />
          <div className="grid gap-6 sm:grid-cols-2">
            <LabeledSlider
              id="clock-a"
              label={
                <>
                  First number: <span className="font-mono text-foreground">{a}</span>
                </>
              }
              min={0}
              max={60}
              value={a}
              onChange={setA}
            />
            <LabeledSlider
              id="clock-b"
              label={
                <>
                  Second number: <span className="font-mono text-foreground">{b}</span>
                </>
              }
              min={0}
              max={60}
              value={b}
              onChange={setB}
            />
          </div>
          <ToggleGroup
            type="single"
            variant="outline"
            value={operation}
            onValueChange={(v) => (v === 'add' || v === 'multiply') && setOperation(v)}
          >
            <ToggleGroupItem value="add">Add</ToggleGroupItem>
            <ToggleGroupItem value="multiply">Multiply</ToggleGroupItem>
          </ToggleGroup>
          <p className="font-mono text-sm leading-7">
            {a} {symbol} {b} = <span className="text-foreground">{exact}</span>
            <br />
            {exact} mod {modulus} = <span className="text-signal">{result}</span>
          </p>
        </div>
        <ClockFace modulus={modulus} start={start} result={result} />
      </div>
    </Widget>
  )
}
