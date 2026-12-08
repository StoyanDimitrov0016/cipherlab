import { useState } from 'react'
import { type HashFlavour, bucketSequentialInputs } from '../lib/distribution'

interface UseDistributionOptions {
  readonly initialSamples: number
  readonly buckets: number
}

export function useDistribution({ initialSamples, buckets }: UseDistributionOptions) {
  const [samples, setSamples] = useState(initialSamples)
  const [flavour, setFlavour] = useState<HashFlavour>('sha256')
  const counts = bucketSequentialInputs(flavour, samples, buckets)
  return { samples, setSamples, flavour, setFlavour, counts, expected: samples / buckets }
}
