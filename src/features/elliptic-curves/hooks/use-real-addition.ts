import { useState } from 'react'
import { addOnRealCurve, realY } from '../lib/real-curve'

export const REAL_X_MIN = -1.9
export const REAL_X_MAX = 4.6

export function useRealAddition() {
  const [x1, setX1] = useState(-1.2)
  const [x2, setX2] = useState(1.6)
  const [upper1, setUpper1] = useState(true)
  const [upper2, setUpper2] = useState(false)

  const vertical = x1 === x2 && upper1 !== upper2
  const addition = vertical ? null : addOnRealCurve(x1, upper1, x2, upper2)

  const samples = Array.from(
    { length: 200 },
    (_, i) => REAL_X_MIN + ((REAL_X_MAX - REAL_X_MIN) * i) / 199,
  )
  const upperBranch = samples.map((x) => ({ x, y: realY(x) }))
  const lowerBranch = samples.map((x) => ({ x, y: -realY(x) }))

  return {
    x1,
    setX1,
    x2,
    setX2,
    upper1,
    setUpper1,
    upper2,
    setUpper2,
    vertical,
    addition,
    upperBranch,
    lowerBranch,
  }
}
