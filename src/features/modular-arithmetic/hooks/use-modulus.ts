import { useState } from 'react'

interface UseModulusOptions {
  readonly initial: number
}

/** A single number a widget is parameterised by. */
export function useModulus({ initial }: UseModulusOptions) {
  const [modulus, setModulus] = useState(initial)
  return { modulus, setModulus }
}
