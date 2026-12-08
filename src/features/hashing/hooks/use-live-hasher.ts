import { useState } from 'react'
import { toHex, utf8 } from '@/shared/crypto/bytes'
import { sha256 } from '@/shared/crypto/sha256'

interface UseLiveHasherOptions {
  readonly initialText: string
}

export function useLiveHasher({ initialText }: UseLiveHasherOptions) {
  const [text, setText] = useState(initialText)
  const bytes = utf8(text)
  const digest = sha256(bytes)
  return { text, setText, byteLength: bytes.length, digest, hex: toHex(digest) }
}
