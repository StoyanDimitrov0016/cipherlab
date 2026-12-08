import { useGuessingCost } from '../hooks/use-guessing-cost'
import { ATTACKERS, CHARSETS, describeDuration } from '@/shared/crypto/entropy'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'

export function GuessingCost() {
  const {
    charsets,
    setCharsets,
    length,
    setLength,
    attackerId,
    setAttackerId,
    pool,
    bits,
    seconds,
    keySeconds,
  } = useGuessingCost()
  return (
    <Widget label="How long would guessing take?">
      <div className="grid gap-6">
        <div>
          <p className="mb-2 text-sm text-muted-foreground">Characters allowed</p>
          <ToggleGroup
            type="multiple"
            variant="outline"
            value={charsets}
            onValueChange={setCharsets}
          >
            {CHARSETS.map((c) => (
              <ToggleGroupItem key={c.id} value={c.id}>
                {c.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <LabeledSlider
          id="guess-length"
          label={
            <>
              Length: <span className="font-mono text-foreground">{length}</span> characters
            </>
          }
          min={1}
          max={32}
          value={length}
          onChange={setLength}
        />
        <div>
          <p className="mb-2 text-sm text-muted-foreground">The attacker</p>
          <ToggleGroup
            type="single"
            variant="outline"
            value={attackerId}
            onValueChange={(v) => v !== '' && setAttackerId(v)}
            className="flex-wrap"
          >
            {ATTACKERS.map((a) => (
              <ToggleGroupItem key={a.id} value={a.id}>
                {a.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
        <Stat label="Pool size" value={String(pool)} />
        <Stat label="Entropy" value={`${bits.toFixed(1)} bits`} />
        <Stat
          label="Average time to guess"
          value={pool === 0 ? '–' : describeDuration(seconds)}
          tone="signal"
        />
        <Stat label="A 128-bit key, same attacker" value={describeDuration(keySeconds)} />
      </div>
    </Widget>
  )
}
