import { useState } from 'react'
import { type KeyPair, keyPairOf, parsePrivateKey } from '@/shared/crypto/keys'
import { randomPrivateKeyHex } from '@/shared/crypto/random'

interface UseKeyPairOptions {
  readonly initialText: string
}

export function useKeyPair({ initialText }: UseKeyPairOptions) {
  const [text, setText] = useState(initialText)
  const privateKey = parsePrivateKey(text)
  const pair: KeyPair | null = privateKey === null ? null : keyPairOf(privateKey)
  return {
    text,
    setText,
    pair,
    roll: () => setText(randomPrivateKeyHex()),
  }
}
