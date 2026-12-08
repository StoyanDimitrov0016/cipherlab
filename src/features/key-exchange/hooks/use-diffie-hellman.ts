import { useState } from 'react'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { discreteLogByTrial, powMod } from '@/shared/math/small-modular'

export function useDiffieHellman() {
  const [primeIndex, setPrimeIndex] = useState(SMALL_PRIMES.indexOf(23))
  const [g, setG] = useState(5)
  const [a, setA] = useState(6)
  const [b, setB] = useState(15)

  const p = SMALL_PRIMES[primeIndex]
  const base = Math.min(g, p - 1)
  const alice = Math.min(a, p - 2)
  const bob = Math.min(b, p - 2)
  const publicA = powMod(base, alice, p)
  const publicB = powMod(base, bob, p)
  return {
    p,
    primeIndex,
    setPrimeIndex,
    g: base,
    setG,
    a: alice,
    setA,
    b: bob,
    setB,
    publicA,
    publicB,
    aliceShared: powMod(publicB, alice, p),
    bobShared: powMod(publicA, bob, p),
    eveTries: discreteLogByTrial(base, publicA, p),
  }
}
