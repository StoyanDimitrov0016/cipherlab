import { Swords } from 'lucide-react'
import { useWeakSeedAttack } from '../hooks/use-weak-seed-attack'
import { Button } from '@/shared/ui/button'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'

export function WeakSeedAttack() {
  const { seedBits, setSeedBits, victimKey, result, attack } = useWeakSeedAttack()
  return (
    <Widget label="Break a key made from a small seed">
      <LabeledSlider
        id="seed-bits"
        label={
          <>
            The generator was seeded with a number of only{' '}
            <span className="font-mono text-foreground">{seedBits}</span> bits (
            {(2 ** seedBits).toLocaleString()} possible seeds)
          </>
        }
        min={8}
        max={22}
        value={seedBits}
        onChange={setSeedBits}
      />
      <div className="mt-6">
        <Caption>The victim's "128-bit" key</Caption>
        <HashText className="mt-2 text-primary">{victimKey}</HashText>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button onClick={attack}>
          <Swords />
          Try every seed
        </Button>
        <p className="text-sm text-muted-foreground">
          {result === null
            ? 'Rebuilds a key from seed 0, 1, 2 … until one matches.'
            : `Seed ${result.seed?.toLocaleString() ?? '?'} reproduces the key.`}
        </p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-3">
        <Stat
          label="Seeds tried"
          value={result === null ? '–' : result.tries.toLocaleString()}
          tone="signal"
        />
        <Stat
          label="Time taken"
          value={result === null ? '–' : `${Math.round(result.milliseconds)} ms`}
        />
        <Stat label="Real strength of the key" value={`${seedBits} bits`} />
      </div>
    </Widget>
  )
}
