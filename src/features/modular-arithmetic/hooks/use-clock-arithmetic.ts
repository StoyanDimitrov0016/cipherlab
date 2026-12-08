import { useState } from 'react'
import { modN } from '@/shared/math/small-modular'

export type ClockOperation = 'add' | 'multiply'

export function useClockArithmetic() {
  const [modulus, setModulus] = useState(12)
  const [a, setA] = useState(9)
  const [b, setB] = useState(5)
  const [operation, setOperation] = useState<ClockOperation>('add')

  const exact = operation === 'add' ? a + b : a * b
  return {
    modulus,
    setModulus,
    a,
    setA,
    b,
    setB,
    operation,
    setOperation,
    exact,
    start: modN(a, modulus),
    result: modN(exact, modulus),
  }
}
