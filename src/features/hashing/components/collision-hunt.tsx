import { useCollisionHunt } from '../hooks/use-collision-hunt'
import { toHex, utf8 } from '@/shared/crypto/bytes'
import { expectedAttempts } from '../lib/collision-search'
import { sha256 } from '@/shared/crypto/sha256'
import { Slider } from '@/shared/ui/slider'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { WidgetStage } from '@/shared/lesson/widget-stage'

interface CollidingInputProps {
  readonly input: string
  readonly keptChars: number
}

function CollidingInput({ input, keptChars }: CollidingInputProps) {
  const hex = toHex(sha256(utf8(input)))
  return (
    <div>
      <Caption>Input “{input}”</Caption>
      <HashText className="mt-1">
        <span className="rounded bg-signal/15 text-signal">{hex.slice(0, keptChars)}</span>
        <span className="text-muted-foreground">{hex.slice(keptChars)}</span>
      </HashText>
    </div>
  )
}

export function CollisionHunt() {
  const { bits, setBits, searchedBits, commitBits, result } = useCollisionHunt({ initialBits: 20 })
  const keptChars = Math.ceil(searchedBits / 4)

  return (
    <Widget label="Hunt for a collision in a shrunken SHA-256">
      <div className="grid gap-8">
        <div>
          <label htmlFor="hunt-bits" className="text-sm text-muted-foreground">
            Keep <span className="font-mono text-foreground">{bits}</span> bits ·{' '}
            {(2 ** bits).toLocaleString()} possible outputs
          </label>
          <Slider
            id="hunt-bits"
            className="mt-3"
            min={8}
            max={32}
            step={1}
            value={[bits]}
            onValueChange={([v]) => setBits(v)}
            onValueCommit={([v]) => commitBits(v)}
          />
        </div>

        <WidgetStage title="The search">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <Stat label="Kept bits" value={String(searchedBits)} />
            <Stat label="Tries needed" value={result.attempts.toLocaleString()} tone="signal" />
            <Stat
              label="Expected (≈1.25·√N)"
              value={expectedAttempts(searchedBits).toLocaleString()}
            />
          </div>
        </WidgetStage>

        <WidgetStage title="The two inputs that collide">
          <div className="grid gap-4">
            <CollidingInput input={result.first} keptChars={keptChars} />
            <CollidingInput input={result.second} keptChars={keptChars} />
          </div>
        </WidgetStage>
      </div>
    </Widget>
  )
}
