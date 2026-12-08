import { useState } from 'react'
import { findCollision } from '../lib/collision-search'

interface UseCollisionHuntOptions {
  readonly initialBits: number
}

/**
 * `bits` follows the slider while dragging; `searchedBits` only updates on release, so the
 * (potentially heavy) search runs once per choice and the result is always on screen.
 */
export function useCollisionHunt({ initialBits }: UseCollisionHuntOptions) {
  const [bits, setBits] = useState(initialBits)
  const [searchedBits, setSearchedBits] = useState(initialBits)
  const result = findCollision(searchedBits)

  return { bits, setBits, searchedBits, commitBits: setSearchedBits, result }
}
