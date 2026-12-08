import { useState } from 'react'
import { utf8 } from '@/shared/crypto/bytes'
import { messageNumber, sign, verifyWithWorking } from '@/shared/crypto/ecdsa'
import { parsePrivateKey } from '@/shared/crypto/keys'
import { randomPrivateKeyHex } from '@/shared/crypto/random'
import { publicKey } from '@/shared/crypto/secp256k1'

interface UseSignatureLabOptions {
  readonly initialKey: string
  readonly initialMessage: string
}

export function useSignatureLab({ initialKey, initialMessage }: UseSignatureLabOptions) {
  const [keyText, setKeyText] = useState(initialKey)
  const [message, setMessage] = useState(initialMessage)
  /** `null` means "the message arrived untouched". */
  const [received, setReceived] = useState<string | null>(null)
  const [signatureTampered, setSignatureTampered] = useState(false)

  const d = parsePrivateKey(keyText)
  const z = messageNumber(utf8(message))
  const signing = d === null ? null : sign(d, z)

  const receivedMessage = received ?? message
  const check =
    d === null || signing === null
      ? null
      : verifyWithWorking(
          publicKey(d),
          messageNumber(utf8(receivedMessage)),
          signatureTampered
            ? { r: signing.signature.r, s: signing.signature.s + 1n }
            : signing.signature,
        )

  return {
    keyText,
    setKeyText,
    rollKey: () => setKeyText(randomPrivateKeyHex()),
    message,
    setMessage,
    receivedMessage,
    setReceived,
    signatureTampered,
    setSignatureTampered,
    z,
    signing,
    check,
    publicPoint: d === null ? null : publicKey(d),
  }
}
