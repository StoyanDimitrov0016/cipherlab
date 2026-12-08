import { toHex, utf8 } from '@/shared/crypto/bytes'
import { type Signature, messageNumber, sign, verifyWithWorking } from '@/shared/crypto/ecdsa'
import { sha256 } from '@/shared/crypto/sha256'
import { publicKey } from '@/shared/crypto/secp256k1'

export type Person = 'Alice' | 'Bob' | 'Carol' | 'Eve'

/** Demo keys: the SHA-256 of each name. Fine for a lesson, terrible for real money. */
export function personKey(person: Person): bigint {
  return BigInt(`0x${toHex(sha256(utf8(`demo key of ${person}`)))}`)
}

export interface Utxo {
  readonly id: string
  readonly owner: Person
  readonly amount: number
}

export interface TxOutput {
  readonly to: Person
  readonly amount: number
}

export interface Tx {
  readonly inputs: readonly string[]
  readonly outputs: readonly TxOutput[]
}

/**
 * A simplified serialisation: what the signature commits to. Real Bitcoin uses a binary format
 * and a more elaborate "sighash", but the principle is the same: every input and output is covered.
 */
export function serializeTx(tx: Tx): string {
  return `${tx.inputs.join(',')}>${tx.outputs.map((o) => `${o.to}:${o.amount}`).join(',')}`
}

export function signTx(tx: Tx, signer: Person): Signature {
  return sign(personKey(signer), messageNumber(utf8(serializeTx(tx)))).signature
}

export interface Check {
  readonly label: string
  readonly ok: boolean
  readonly detail: string
}

/** The three questions a node asks of a transaction. */
export function validateTx(
  tx: Tx,
  signature: Signature,
  ledger: readonly Utxo[],
  spent: ReadonlySet<string>,
): Check[] {
  const found = tx.inputs.map((id) => ledger.find((u) => u.id === id))
  const missing = found.some((u) => u === undefined)
  const duplicated = new Set(tx.inputs).size !== tx.inputs.length
  const alreadySpent = duplicated || tx.inputs.some((id) => spent.has(id))
  const owner = found[0]?.owner
  const totalIn = found.reduce((sum, u) => sum + (u?.amount ?? 0), 0)
  const totalOut = tx.outputs.reduce((sum, o) => sum + o.amount, 0)
  const signatureOk =
    owner !== undefined &&
    verifyWithWorking(publicKey(personKey(owner)), messageNumber(utf8(serializeTx(tx))), signature)
      .valid
  return [
    {
      label: 'Inputs exist and are unspent',
      ok: !missing && !alreadySpent,
      detail: missing
        ? 'An input is not in the ledger.'
        : alreadySpent
          ? 'This coin was already spent earlier.'
          : 'Every input is an unspent output.',
    },
    {
      label: "Signature matches the coin's owner",
      ok: signatureOk,
      detail: signatureOk
        ? `Valid for ${owner}'s public key and this exact transaction.`
        : `Does not verify against ${owner ?? 'the owner'}'s key for this exact transaction.`,
    },
    {
      label: 'Outputs do not exceed inputs',
      ok: totalOut <= totalIn,
      detail: `${totalIn} in, ${totalOut} out${totalIn > totalOut ? `, ${totalIn - totalOut} left as the miner's fee` : ''}.`,
    },
  ]
}
