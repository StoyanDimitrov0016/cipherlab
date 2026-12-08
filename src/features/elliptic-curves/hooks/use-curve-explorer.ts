import { useState } from 'react'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { toyGroup } from '../lib/toy-curve'

export function useCurveExplorer() {
  const [primeIndex, setPrimeIndex] = useState(SMALL_PRIMES.indexOf(61))
  const [layers, setLayers] = useState<string[]>(['curve', 'dots'])
  const p = SMALL_PRIMES[primeIndex]
  const group = toyGroup(p)
  return {
    p,
    primeIndex,
    setPrimeIndex,
    layers,
    setLayers,
    pointCount: group.points.length + 1,
    dots: group.points.map((pt) => ({ x: Number(pt.x), y: Number(pt.y), kind: 'point' as const })),
  }
}
