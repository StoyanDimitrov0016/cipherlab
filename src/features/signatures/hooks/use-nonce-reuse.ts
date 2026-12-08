import { useState } from 'react'
import { utf8 } from '@/shared/crypto/bytes'
import {
  deterministicNonce,
  messageNumber,
  recoverFromReusedNonce,
  signWithNonce,
} from '@/shared/crypto/ecdsa'
import { publicKey } from '@/shared/crypto/secp256k1'

const PRIVATE_KEY = 0x3f9a6c1e5d2b7084a1c6e93d0f58b247a6d1c3e90b5f2a8174cd6e0953ba81f7n
const MESSAGES = ['Meet Alice at noon', 'Meet Mallory at midnight'] as const

export function useNonceReuse() {
  const [reuse, setReuse] = useState(true)

  const zs = MESSAGES.map((m) => messageNumber(utf8(m)))
  const sharedNonce = deterministicNonce(PRIVATE_KEY, zs[0])
  const signatures = zs.map((z) =>
    signWithNonce(PRIVATE_KEY, z, reuse ? sharedNonce : deterministicNonce(PRIVATE_KEY, z)),
  )
  const recovered = recoverFromReusedNonce(
    publicKey(PRIVATE_KEY),
    { z: zs[0], signature: signatures[0].signature },
    { z: zs[1], signature: signatures[1].signature },
  )
  return { reuse, setReuse, messages: MESSAGES, signatures, recovered, privateKey: PRIVATE_KEY }
}
