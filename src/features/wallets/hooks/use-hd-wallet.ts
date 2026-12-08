import { useDeferredValue, useState } from 'react'
import { deriveKey } from '../lib/bip32'
import { fromHex, utf8 } from '@/shared/crypto/bytes'
import { legacyAddress } from '../lib/address'
import { keyPairOf } from '@/shared/crypto/keys'

const ACCOUNT_PATH = "m/44'/0'/0'/0"
const COUNT = 5

interface UseHdWalletOptions {
  readonly initialSeed: string
}

export function useHdWallet({ initialSeed }: UseHdWalletOptions) {
  const [seed, setSeed] = useState(initialSeed)
  const deferred = useDeferredValue(seed)
  const bytes = utf8(deferred)
  const accounts = Array.from({ length: COUNT }, (_, index) => {
    const path = `${ACCOUNT_PATH}/${index}`
    const pair = keyPairOf(deriveKey(bytes, path).privateKey)
    return { path, address: legacyAddress(fromHex(pair.compressed)), publicKey: pair.compressed }
  })
  return { seed, setSeed, accounts, pending: deferred !== seed, count: COUNT }
}
