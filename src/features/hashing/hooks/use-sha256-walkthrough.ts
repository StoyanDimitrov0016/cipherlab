import { useState } from 'react'
import { utf8 } from '@/shared/crypto/bytes'
import { sha256Trace } from '@/shared/crypto/sha256'

interface UseSha256WalkthroughOptions {
  readonly initialText: string
}

export function useSha256Walkthrough({ initialText }: UseSha256WalkthroughOptions) {
  const [text, setText] = useState(initialText)
  const [blockChoice, setBlockChoice] = useState(0)
  const [roundIndex, setRoundIndex] = useState(0)

  const trace = sha256Trace(utf8(text))
  const block = trace.blocks[Math.min(blockChoice, trace.blocks.length - 1)]
  const round = block.rounds[roundIndex]
  const previousRegisters = roundIndex === 0 ? block.before : block.rounds[roundIndex - 1].registers

  return {
    text,
    setText,
    trace,
    block,
    setBlockChoice,
    round,
    roundIndex,
    setRoundIndex,
    previousRegisters,
  }
}
