import { useSha256Walkthrough } from '../hooks/use-sha256-walkthrough'
import { SHORT_PRESETS, TWO_BLOCK_PRESET } from '@/shared/lesson/presets'
import { Button } from '@/shared/ui/button'
import { Textarea } from '@/shared/ui/textarea'
import { FinishStep } from './finish-step'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { PaddingStep } from './padding-step'
import { PresetDice } from '@/shared/lesson/preset-dice'
import { RoundsStep } from './rounds-step'
import { ScheduleStep } from './schedule-step'
import { Widget } from '@/shared/lesson/widget'

const WALKTHROUGH_PRESETS = [...SHORT_PRESETS, TWO_BLOCK_PRESET]

/** The message card first, then the four steps one after another, all computed from that message. */
export function Sha256Walkthrough() {
  const { text, setText, trace, block, setBlockChoice, round, setRoundIndex, previousRegisters } =
    useSha256Walkthrough({ initialText: 'abc' })

  return (
    <>
      <Widget label="Your message">
        <MessageFieldHeader htmlFor="walk-input" label="Short is easier to follow">
          <PresetDice presets={WALKTHROUGH_PRESETS} current={text} onPick={setText} />
        </MessageFieldHeader>
        <Textarea
          id="walk-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          className="mt-2 field-sizing-fixed resize-none font-mono"
          spellCheck={false}
        />
        <div className="mt-4 flex min-h-8 flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">
            Block {block.index + 1} of {trace.blocks.length}
          </span>
          {trace.blocks.map((b) => (
            <Button
              key={b.index}
              size="sm"
              variant={b.index === block.index ? 'default' : 'secondary'}
              disabled={trace.blocks.length === 1}
              onClick={() => setBlockChoice(b.index)}
            >
              {b.index + 1}
            </Button>
          ))}
        </div>
      </Widget>

      <PaddingStep padded={trace.padded} padding={trace.padding} />
      <ScheduleStep schedule={block.schedule} />
      <RoundsStep
        round={round}
        previousRegisters={previousRegisters}
        onRoundChange={setRoundIndex}
      />
      <FinishStep
        block={block}
        digest={trace.digest}
        isLastBlock={block.index === trace.blocks.length - 1}
      />
    </>
  )
}
