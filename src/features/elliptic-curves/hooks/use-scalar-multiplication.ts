import { useState } from 'react'
import { type Point, add, multiplyTrace } from '@/shared/crypto/elliptic-curve'
import { toyGroup } from '../lib/toy-curve'
import { SMALL_PRIMES } from '@/shared/math/small-modular'

export function useScalarMultiplication() {
  const [primeIndex, setPrimeIndexState] = useState(SMALL_PRIMES.indexOf(97))
  const [k, setK] = useState(23)

  const p = SMALL_PRIMES[primeIndex]
  const group = toyGroup(p)
  const scalar = Math.min(k, group.order)

  const multiples: Point[] = []
  let running: Point = null
  for (let i = 1; i <= scalar; i++) {
    running = add(group.curve, running, group.generator)
    multiples.push(running)
  }

  return {
    p,
    primeIndex,
    setPrimeIndex: (index: number) => {
      setPrimeIndexState(index)
      setK(5)
    },
    k: scalar,
    setK,
    group,
    multiples,
    result: multiples[multiples.length - 1],
    trace: multiplyTrace(group.curve, BigInt(scalar), group.generator),
  }
}
