import { useState } from 'react'
import { sharedPoint } from '../lib/key-exchange'
import { parsePrivateKey } from '@/shared/crypto/keys'
import { randomPrivateKeyHex } from '@/shared/crypto/random'
import { publicKey, serializePublicKey } from '@/shared/crypto/secp256k1'
import { toHex } from '@/shared/crypto/bytes'

interface UseEcdhOptions {
  readonly initialAlice: string
  readonly initialBob: string
}

function fresh() {
  return randomPrivateKeyHex()
}

export function useEcdh({ initialAlice, initialBob }: UseEcdhOptions) {
  const [aliceText, setAliceText] = useState(initialAlice)
  const [bobText, setBobText] = useState(initialBob)

  const alice = parsePrivateKey(aliceText)
  const bob = parsePrivateKey(bobText)
  const ready = alice !== null && bob !== null
  const alicePublic = alice === null ? null : publicKey(alice)
  const bobPublic = bob === null ? null : publicKey(bob)
  return {
    aliceText,
    setAliceText,
    bobText,
    setBobText,
    rollAlice: () => setAliceText(fresh()),
    rollBob: () => setBobText(fresh()),
    alicePublicHex: alicePublic === null ? null : toHex(serializePublicKey(alicePublic, true)),
    bobPublicHex: bobPublic === null ? null : toHex(serializePublicKey(bobPublic, true)),
    aliceSecret: ready && bobPublic !== null ? sharedPoint(alice, bobPublic).x : null,
    bobSecret: ready && alicePublic !== null ? sharedPoint(bob, alicePublic).x : null,
  }
}
