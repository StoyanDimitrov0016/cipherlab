import { Fingerprint, Repeat, Ruler } from 'lucide-react'
import { useLiveHasher } from '../hooks/use-live-hasher'
import { MESSAGE_PRESETS } from '@/shared/lesson/presets'
import { Textarea } from '@/shared/ui/textarea'
import { BitGrid } from '@/shared/lesson/bit-grid'
import { BitLegend } from '@/shared/lesson/bit-legend'
import { Caption } from '@/shared/lesson/caption'
import { FactsGrid, type Fact } from '@/shared/lesson/facts-grid'
import { HashText } from '@/shared/lesson/hash-text'
import { HexBitsExplainer } from './hex-bits-explainer'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { PresetDice } from '@/shared/lesson/preset-dice'
import { Widget } from '@/shared/lesson/widget'

const FACTS: readonly Fact[] = [
  {
    icon: Ruler,
    title: 'Fixed size',
    text: 'A single letter or an entire movie: the digest is always 256 bits. Try deleting everything but one character.',
  },
  {
    icon: Repeat,
    title: 'Deterministic',
    text: 'Type the same text twice and you get the same digest, on any computer, forever. That is what makes it a fingerprint.',
  },
  {
    icon: Fingerprint,
    title: 'One-way',
    text: 'Going from text to digest is instant. Going back would mean guessing every possible input. There is no reverse gear.',
  },
]

export function LiveHasher() {
  const { text, setText, byteLength, digest, hex } = useLiveHasher({ initialText: 'Hello, hash!' })
  return (
    <>
      <Widget label="Try it · SHA-256">
        <MessageFieldHeader htmlFor="live-input" label="Your message">
          <PresetDice presets={MESSAGE_PRESETS} current={text} onPick={setText} />
        </MessageFieldHeader>
        <Textarea
          id="live-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="mt-2 field-sizing-fixed resize-none font-mono"
          spellCheck={false}
        />
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div>
            <Caption>Digest · 256 bits · always 64 hex characters</Caption>
            <HashText className="mt-2 text-primary">{hex}</HashText>
            <p className="mt-3 text-xs text-muted-foreground">
              Input: {byteLength} byte{byteLength === 1 ? '' : 's'}. Output: always 32 bytes.
            </p>
          </div>
          <div className="grid gap-3">
            <BitGrid bytes={digest} label="The 256 bits of the digest" />
            <BitLegend />
          </div>
        </div>
      </Widget>
      <HexBitsExplainer hex={hex} />
      <FactsGrid facts={FACTS} />
    </>
  )
}
