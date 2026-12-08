import { Pickaxe } from 'lucide-react'
import { useProofOfWork } from '../hooks/use-proof-of-work'
import { expectedWork } from '../lib/proof-of-work'
import { MESSAGE_PRESETS } from '@/shared/lesson/presets'
import { Input } from '@/shared/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { PresetDice } from '@/shared/lesson/preset-dice'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'

const DIFFICULTIES = [1, 2, 3, 4] as const

export function ProofOfWork() {
  const { text, setText, difficulty, setDifficulty, result } = useProofOfWork({
    initialText: 'Alice pays Bob 5 coins',
    initialDifficulty: 3,
  })

  return (
    <Widget label="Mine a block">
      <div className="grid gap-8">
        <div>
          <MessageFieldHeader htmlFor="pow-input" label="Block contents">
            <PresetDice presets={MESSAGE_PRESETS} current={text} onPick={setText} />
          </MessageFieldHeader>
          <Input
            id="pow-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-2 font-mono"
            spellCheck={false}
          />
          <p className="mt-5 mb-2 text-sm text-muted-foreground">Leading zeros required</p>
          <ToggleGroup
            type="single"
            variant="outline"
            value={String(difficulty)}
            onValueChange={(v) => v !== '' && setDifficulty(Number(v))}
          >
            {DIFFICULTIES.map((d) => (
              <ToggleGroupItem key={d} value={String(d)} aria-label={`${d} leading zeros`}>
                {d}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <Stat label="Nonce found" value={result.nonce.toLocaleString()} />
            <Stat label="Hashes tried" value={result.attempts.toLocaleString()} />
            <Stat label="Expected (16ⁿ)" value={expectedWork(difficulty).toLocaleString()} />
          </div>
          <div className="mt-5 grid gap-1">
            <Caption>
              <Pickaxe className="mr-1 inline size-3.5" />
              SHA-256 of “{text}
              {result.nonce}”
            </Caption>
            <HashText>
              <span className="text-primary">{result.hash.slice(0, difficulty)}</span>
              <span className="text-foreground/90">{result.hash.slice(difficulty)}</span>
            </HashText>
          </div>
        </div>
      </div>
    </Widget>
  )
}
