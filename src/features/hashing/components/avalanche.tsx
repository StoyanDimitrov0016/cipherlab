import { useAvalanche } from '../hooks/use-avalanche'
import { SHORT_PRESETS } from '@/shared/lesson/presets'
import { Input } from '@/shared/ui/input'
import { Slider } from '@/shared/ui/slider'
import { AvalancheDigests } from './avalanche-digests'
import { AvalancheDistribution } from './avalanche-distribution'
import { BitGrid } from '@/shared/lesson/bit-grid'
import { BitLegend } from '@/shared/lesson/bit-legend'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { PresetDice } from '@/shared/lesson/preset-dice'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { WidgetStage } from '@/shared/lesson/widget-stage'

export function Avalanche() {
  const { text, setText, setBit, chosenBit, totalBits, pair, distribution, windowLabels } =
    useAvalanche({ initialText: 'hello world' })

  return (
    <Widget label="Flip one bit of the input">
      <div className="grid gap-8">
        <div>
          <MessageFieldHeader htmlFor="av-input" label="Message">
            <PresetDice presets={SHORT_PRESETS} current={text} onPick={setText} />
          </MessageFieldHeader>
          <Input
            id="av-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-2 font-mono"
            spellCheck={false}
          />
        </div>

        {pair === null ? (
          <p className="text-sm text-muted-foreground">Type something to flip a bit of it.</p>
        ) : (
          <>
            <WidgetStage title="Flip exactly one bit">
              <div className="grid gap-3">
                <BitGrid
                  bytes={pair.flipped}
                  reference={pair.original}
                  label="The message as bits; the flipped bit is amber"
                />
                <BitLegend showChanged />
              </div>
              <div className="mt-5 flex items-baseline justify-between text-sm">
                <label htmlFor="av-bit" className="text-muted-foreground">
                  Flip bit <span className="font-mono text-foreground">{chosenBit}</span> of{' '}
                  {totalBits}
                </label>
                <span className="font-mono text-xs text-muted-foreground">
                  byte {chosenBit >> 3}, bit {chosenBit & 7}
                </span>
              </div>
              <Slider
                id="av-bit"
                className="mt-3"
                min={0}
                max={totalBits - 1}
                step={1}
                value={[chosenBit]}
                onValueChange={([v]) => setBit(v)}
              />
            </WidgetStage>

            <WidgetStage title="Compare the fingerprints">
              <AvalancheDigests pair={pair} />
              <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
                <Stat label="Input bits changed" value="1" />
                <Stat
                  label="Output bits changed"
                  value={`${pair.changedBits} / 256`}
                  tone="signal"
                />
                <Stat
                  label="Share of output"
                  value={`${((pair.changedBits / 256) * 100).toFixed(1)}%`}
                />
              </div>
            </WidgetStage>

            <WidgetStage title="Is that a fluke? Try every bit">
              <AvalancheDistribution
                counts={distribution.counts}
                mean={distribution.mean}
                totalBits={totalBits}
                xLabels={windowLabels}
              />
            </WidgetStage>
          </>
        )}
      </div>
    </Widget>
  )
}
