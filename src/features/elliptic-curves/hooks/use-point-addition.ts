import { useState } from 'react'
import { addWithWorking } from '@/shared/crypto/elliptic-curve'
import { toyGroup } from '../lib/toy-curve'
import { SMALL_PRIMES } from '@/shared/math/small-modular'

export type Selecting = 'first' | 'second'

export function usePointAddition() {
  const [primeIndex, setPrimeIndexState] = useState(SMALL_PRIMES.indexOf(37))
  const [firstIndex, setFirstIndex] = useState(3)
  const [secondIndex, setSecondIndex] = useState(11)
  const [selecting, setSelecting] = useState<Selecting>('first')

  const p = SMALL_PRIMES[primeIndex]
  const group = toyGroup(p)
  const first = group.points[Math.min(firstIndex, group.points.length - 1)]
  const second = group.points[Math.min(secondIndex, group.points.length - 1)]
  const working = addWithWorking(group.curve, first, second)

  function select(x: number, y: number) {
    const index = group.points.findIndex((pt) => Number(pt.x) === x && Number(pt.y) === y)
    if (index === -1) return
    if (selecting === 'first') setFirstIndex(index)
    else setSecondIndex(index)
  }

  return {
    p,
    primeIndex,
    setPrimeIndex: (index: number) => {
      setPrimeIndexState(index)
      setFirstIndex(1)
      setSecondIndex(4)
    },
    selecting,
    setSelecting,
    select,
    first,
    second,
    working,
    points: group.points,
  }
}
