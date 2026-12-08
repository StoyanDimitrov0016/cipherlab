import { useState } from 'react'
import { modInverseTrace } from '@/shared/math/modular'

export function useModularInverse() {
  const [modulus, setModulus] = useState(97)
  const [a, setA] = useState(35)
  const working = modInverseTrace(BigInt(a), BigInt(modulus))
  return { modulus, setModulus, a, setA, working }
}
