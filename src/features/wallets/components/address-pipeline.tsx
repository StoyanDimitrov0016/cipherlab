import { useAddressPipeline } from '../hooks/use-address-pipeline'
import { HashText } from '@/shared/lesson/hash-text'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { RollButton } from '@/shared/lesson/roll-button'
import { Widget } from '@/shared/lesson/widget'
import { Input } from '@/shared/ui/input'

const FIRST_KEY = '1d7c46b3a4bd90e7f2c6a05583b19e0d4c71a8f26b30d5c9e1478a2f6d039b4c'
const STAGE_COUNT = 6

export function AddressPipeline() {
  const { text, setText, stages, roll } = useAddressPipeline({ initialText: FIRST_KEY })
  return (
    <Widget label="From private key to address">
      <MessageFieldHeader htmlFor="address-key" label="Private key (hex)">
        <RollButton label="Roll a random private key" onRoll={roll} />
      </MessageFieldHeader>
      <Input
        id="address-key"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-2 font-mono text-xs"
        spellCheck={false}
        aria-invalid={stages === null}
      />
      <ol className="mt-6 grid gap-5 border-t pt-6">
        {Array.from({ length: STAGE_COUNT }, (_, i) => {
          const stage = stages?.[i]
          const last = i === STAGE_COUNT - 1
          return (
            <li key={i} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {i + 1}. {stage?.label ?? '·'}
                </p>
                <p className="mt-0.5 min-h-4 text-xs text-muted-foreground">
                  {stage ? `${stage.bytes} bytes` : ''}
                </p>
              </div>
              <div>
                <HashText className={last ? 'text-lg text-primary' : 'text-xs text-foreground/90'}>
                  {stage?.value ?? '·'.repeat(last ? 34 : 64)}
                </HashText>
                <p className="mt-1 min-h-5 text-xs text-muted-foreground">
                  {stage?.explanation ?? ''}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </Widget>
  )
}
