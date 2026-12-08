import { useState } from 'react'
import {
  discreteLogByTrial,
  multiplicativeOrder,
  powMod,
  powersOf,
} from '@/shared/math/small-modular'
import { SMALL_PRIMES } from '@/shared/math/small-modular'

export function useModularPowers() {
  const [primeIndex, setPrimeIndex] = useState(SMALL_PRIMES.indexOf(97))
  const [g, setG] = useState(5)
  const [x, setX] = useState(23)

  const p = SMALL_PRIMES[primeIndex]
  const base = Math.min(g, p - 1)
  const exponent = Math.min(x, p - 1)
  const y = powMod(base, exponent, p)
  return {
    p,
    primeIndex,
    setPrimeIndex,
    g: base,
    setG,
    x: exponent,
    setX,
    y,
    powers: powersOf(base, p),
    order: multiplicativeOrder(base, p),
    tries: discreteLogByTrial(base, y, p),
  }
}
