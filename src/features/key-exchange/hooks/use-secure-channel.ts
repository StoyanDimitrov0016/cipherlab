import { useState } from 'react'
import { toHex, utf8 } from '@/shared/crypto/bytes'
import { deriveSymmetricKey, sharedPoint, xorCipher } from '../lib/key-exchange'
import { randomPrivateKey } from '@/shared/crypto/random'
import { publicKey } from '@/shared/crypto/secp256k1'

const ALICE = 0x2b8e4a91c05d7f3361e9a4b87c2d0f15a39e6b4c7d81f0e25a3c9b6d4e170f82n
const BOB = 0x7c15e0a3b94d2f68d1a7c35e90b4f6128e3a5d7c0b91f4e6a28d3c5b7f09e164n
const FIRST_EVE = 0x61d4a7f0e92b3c58a0f1d6e47b93c2085e1a4d7c9b0f3e6a2d85c1b74f09e3a1n

interface UseSecureChannelOptions {
  readonly initialMessage: string
}

function decode(bytes: Uint8Array) {
  return new TextDecoder().decode(bytes)
}

/** Alice and Bob share a key via ECDH; Eve tries to read the message with a key of her own. */
export function useSecureChannel({ initialMessage }: UseSecureChannelOptions) {
  const [message, setMessage] = useState(initialMessage)
  const [eve, setEve] = useState(FIRST_EVE)

  const aliceKey = deriveSymmetricKey(sharedPoint(ALICE, publicKey(BOB)))
  const bobKey = deriveSymmetricKey(sharedPoint(BOB, publicKey(ALICE)))
  // Eve knows both public keys, so the best she can do is combine her own secret with one of them.
  const eveKey = deriveSymmetricKey(sharedPoint(eve, publicKey(ALICE)))

  const ciphertext = xorCipher(aliceKey, utf8(message))
  return {
    message,
    setMessage,
    rerollEve: () => setEve(randomPrivateKey()),
    keyHex: toHex(aliceKey),
    ciphertextHex: toHex(ciphertext),
    bobReads: decode(xorCipher(bobKey, ciphertext)),
    eveReads: decode(xorCipher(eveKey, ciphertext)),
  }
}
