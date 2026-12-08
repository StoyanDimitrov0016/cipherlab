import { useState } from 'react'
import { ATTACKERS, averageSecondsToGuess, entropyBits, poolSize } from '@/shared/crypto/entropy'

export function useGuessingCost() {
  const [charsets, setCharsets] = useState<string[]>(['lower'])
  const [length, setLength] = useState(8)
  const [attackerId, setAttackerId] = useState('laptop')

  const pool = poolSize(charsets)
  const bits = entropyBits(pool, length)
  const attacker = ATTACKERS.find((a) => a.id === attackerId) ?? ATTACKERS[0]
  return {
    charsets,
    setCharsets,
    length,
    setLength,
    attackerId,
    setAttackerId,
    pool,
    bits,
    seconds: averageSecondsToGuess(bits, attacker.guessesPerSecond),
    keySeconds: averageSecondsToGuess(128, attacker.guessesPerSecond),
  }
}
