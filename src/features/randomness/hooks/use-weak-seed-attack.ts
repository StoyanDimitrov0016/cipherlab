import { useState } from 'react'
import { type CrackResult, crackWeakKey, weakKeyFromSeed } from '@/shared/crypto/entropy'

/** Which seed the "victim" used, before being cut down to the chosen number of bits. */
const VICTIM_SEED = 0x2f9a31

export function useWeakSeedAttack() {
  const [seedBits, setSeedBitsState] = useState(16)
  const [result, setResult] = useState<CrackResult | null>(null)

  const victimKey = weakKeyFromSeed(VICTIM_SEED % 2 ** seedBits)

  function setSeedBits(bits: number) {
    setSeedBitsState(bits)
    setResult(null)
  }

  return {
    seedBits,
    setSeedBits,
    victimKey,
    result,
    attack: () => setResult(crackWeakKey(victimKey, seedBits)),
  }
}
