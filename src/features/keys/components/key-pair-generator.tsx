import { useKeyPair } from '../hooks/use-key-pair'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { RollButton } from '@/shared/lesson/roll-button'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { Input } from '@/shared/ui/input'

const FIRST_KEY = '1d7c46b3a4bd90e7f2c6a05583b19e0d4c71a8f26b30d5c9e1478a2f6d039b4c'

export function KeyPairGenerator() {
  const { text, setText, pair, roll } = useKeyPair({ initialText: FIRST_KEY })
  return (
    <Widget label="Make a key pair">
      <MessageFieldHeader htmlFor="private-key" label="Private key (hex, a number from 1 to n − 1)">
        <RollButton label="Roll a random private key" onRoll={roll} />
      </MessageFieldHeader>
      <Input
        id="private-key"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-2 font-mono text-xs"
        spellCheck={false}
        aria-invalid={pair === null}
      />
      <p className="mt-1 min-h-4 text-xs text-destructive">
        {pair === null ? 'Enter 1–64 hex digits forming a number between 1 and n − 1.' : ''}
      </p>

      <div className="mt-6 grid gap-5 border-t pt-6">
        <div>
          <Caption>Public key · x coordinate</Caption>
          <HashText className="mt-1 text-primary">
            {pair?.point.x.toString(16).padStart(64, '0') ?? '·'.repeat(64)}
          </HashText>
        </div>
        <div>
          <Caption>Public key · y coordinate</Caption>
          <HashText className="mt-1 text-primary">
            {pair?.point.y.toString(16).padStart(64, '0') ?? '·'.repeat(64)}
          </HashText>
        </div>
        <div>
          <Caption>Compressed form · 33 bytes: parity of y, then x</Caption>
          <HashText className="mt-1 text-foreground/90">
            {pair?.compressed ?? '·'.repeat(66)}
          </HashText>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          <Stat label="Doublings" value={pair === null ? '–' : String(pair.doublings)} />
          <Stat label="Additions" value={pair === null ? '–' : String(pair.additions)} />
          <Stat label="Parity prefix" value={pair === null ? '–' : pair.compressed.slice(0, 2)} />
        </div>
      </div>
    </Widget>
  )
}
