import { base58Decode, base58Encode } from './base58'
import { concatBytes, toHex } from '@/shared/crypto/bytes'
import { ripemd160 } from './ripemd160'
import { sha256 } from '@/shared/crypto/sha256'

export interface AddressStage {
  readonly label: string
  readonly value: string
  readonly bytes: number
  readonly explanation: string
}

function checksum(payload: Uint8Array): Uint8Array {
  return sha256(sha256(payload)).slice(0, 4)
}

/** Every intermediate value on the way from a public key to a legacy Bitcoin address. */
export function addressStages(publicKey: Uint8Array): AddressStage[] {
  const shaHash = sha256(publicKey)
  const hash160 = ripemd160(shaHash)
  const payload = concatBytes(Uint8Array.of(0x00), hash160)
  const check = checksum(payload)
  const address = base58Encode(concatBytes(payload, check))
  return [
    {
      label: 'Public key',
      value: toHex(publicKey),
      bytes: publicKey.length,
      explanation: 'The compressed public key from the previous chapter.',
    },
    {
      label: 'SHA-256',
      value: toHex(shaHash),
      bytes: 32,
      explanation: 'The hash from chapter 1, applied to the key.',
    },
    {
      label: 'RIPEMD-160',
      value: toHex(hash160),
      bytes: 20,
      explanation: 'A second, different hash, to shorten the result to 20 bytes.',
    },
    {
      label: 'Version byte + hash',
      value: toHex(payload),
      bytes: 21,
      explanation: 'A leading 00 marks this as an ordinary Bitcoin address.',
    },
    {
      label: 'Checksum',
      value: toHex(check),
      bytes: 4,
      explanation: 'The first 4 bytes of SHA-256 applied twice to the line above.',
    },
    {
      label: 'Base58 address',
      value: address,
      bytes: 25,
      explanation: 'Payload + checksum written in base 58, so it is short and unambiguous.',
    },
  ]
}

export function legacyAddress(publicKey: Uint8Array): string {
  const stages = addressStages(publicKey)
  return stages[stages.length - 1].value
}

export interface AddressCheck {
  readonly valid: boolean
  readonly reason: string
}

/** Decodes an address and tests its checksum: how a wallet catches a mistyped character. */
export function checkAddress(address: string): AddressCheck {
  const bytes = base58Decode(address)
  if (bytes === null)
    return { valid: false, reason: 'Contains a character that Base58 does not use.' }
  if (bytes.length !== 25)
    return { valid: false, reason: `Decodes to ${bytes.length} bytes, not 25.` }
  const payload = bytes.slice(0, 21)
  const expected = toHex(checksum(payload))
  const found = toHex(bytes.slice(21))
  return expected === found
    ? { valid: true, reason: `Checksum ${found} matches.` }
    : { valid: false, reason: `Checksum is ${found} but the data hashes to ${expected}.` }
}
