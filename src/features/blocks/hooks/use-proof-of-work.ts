import { useState } from 'react'
import { mine } from '../lib/proof-of-work'

interface UseProofOfWorkOptions {
  readonly initialText: string
  readonly initialDifficulty: number
}

export function useProofOfWork({ initialText, initialDifficulty }: UseProofOfWorkOptions) {
  const [text, setText] = useState(initialText)
  const [difficulty, setDifficulty] = useState(initialDifficulty)
  const result = mine(text, difficulty)
  return { text, setText, difficulty, setDifficulty, result }
}
