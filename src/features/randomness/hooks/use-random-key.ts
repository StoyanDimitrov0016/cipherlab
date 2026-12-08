import { useState } from 'react'
import { randomBytes } from '@/shared/crypto/random'

interface UseRandomKeyOptions {
  /** Shown before the first click, so the server and browser render the same thing. */
  readonly initialKey: Uint8Array
}

export function useRandomKey({ initialKey }: UseRandomKeyOptions) {
  const [key, setKey] = useState(initialKey)
  let ones = 0
  for (const byte of key) {
    for (let bit = 0; bit < 8; bit++) ones += (byte >> bit) & 1
  }
  return { key, ones, generate: () => setKey(randomBytes(32)) }
}
