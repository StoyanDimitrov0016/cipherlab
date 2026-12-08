import { useState } from 'react'
import { checkAddress } from '../lib/address'
import { BASE58_ALPHABET } from '../lib/base58'

interface UseAddressTypoOptions {
  readonly initialAddress: string
}

export function useAddressTypo({ initialAddress }: UseAddressTypoOptions) {
  const [address, setAddress] = useState(initialAddress)
  return {
    address,
    setAddress,
    result: checkAddress(address.trim()),
    reset: () => setAddress(initialAddress),
    /** Replaces one random character, as a slip of the finger would. */
    typo: () => {
      const at = 1 + Math.floor(Math.random() * (address.length - 1))
      let next = address[at]
      while (next === address[at])
        next = BASE58_ALPHABET[Math.floor(Math.random() * BASE58_ALPHABET.length)]
      setAddress(address.slice(0, at) + next + address.slice(at + 1))
    },
  }
}
