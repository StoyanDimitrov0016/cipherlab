import { useState } from 'react'
import { type BruteForceResult, bruteForcePrivateKey, randomSecretOfBits } from '../lib/key-attack'

export function useBruteForceKey() {
  const [bits, setBitsState] = useState(12)
  const [secret, setSecret] = useState<bigint | null>(null)
  const [result, setResult] = useState<BruteForceResult | null>(null)

  return {
    bits,
    setBits: (next: number) => {
      setBitsState(next)
      setSecret(null)
      setResult(null)
    },
    secret,
    result,
    attack: () => {
      const chosen = randomSecretOfBits(bits, Math.random())
      setSecret(chosen)
      setResult(bruteForcePrivateKey(chosen))
    },
  }
}
