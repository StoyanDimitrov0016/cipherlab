import { useState } from 'react'
import { addressStages } from '../lib/address'
import { fromHex } from '@/shared/crypto/bytes'
import { keyPairOf } from '@/shared/crypto/keys'
import { parsePrivateKey } from '@/shared/crypto/keys'
import { randomPrivateKeyHex } from '@/shared/crypto/random'

interface UseAddressPipelineOptions {
  readonly initialText: string
}

export function useAddressPipeline({ initialText }: UseAddressPipelineOptions) {
  const [text, setText] = useState(initialText)
  const key = parsePrivateKey(text)
  const stages = key === null ? null : addressStages(fromHex(keyPairOf(key).compressed))
  return {
    text,
    setText,
    stages,
    roll: () => setText(randomPrivateKeyHex()),
  }
}
