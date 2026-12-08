import { useState } from 'react'
import { type Check, type Tx, type Utxo, signTx, serializeTx, validateTx } from '../lib/transaction'

export type Attack = 'none' | 'tamper' | 'forge' | 'double' | 'inflate'

const LEDGER: readonly Utxo[] = [{ id: 'coin-1', owner: 'Alice', amount: 50 }]
const HONEST: Tx = {
  inputs: ['coin-1'],
  outputs: [
    { to: 'Bob', amount: 30 },
    { to: 'Alice', amount: 19 },
  ],
}

/** Alice signs an honest payment; each attack alters one thing, and the checks decide. */
export function useTransactionLab() {
  const [attack, setAttack] = useState<Attack>('none')

  const tx: Tx =
    attack === 'tamper'
      ? {
          inputs: HONEST.inputs,
          outputs: [{ to: 'Eve', amount: 49 }],
        }
      : attack === 'inflate'
        ? {
            inputs: HONEST.inputs,
            outputs: [
              { to: 'Bob', amount: 30 },
              { to: 'Alice', amount: 90 },
            ],
          }
        : HONEST
  // "tamper" keeps Alice's signature of the honest transaction; the others sign what is shown.
  const signature =
    attack === 'tamper'
      ? signTx(HONEST, 'Alice')
      : attack === 'forge'
        ? signTx(tx, 'Eve')
        : signTx(tx, 'Alice')
  const spent = new Set(attack === 'double' ? ['coin-1'] : [])
  const checks: Check[] = validateTx(tx, signature, LEDGER, spent)
  return {
    attack,
    setAttack,
    tx,
    serialized: serializeTx(tx),
    signatureHex: signature.r.toString(16).padStart(64, '0'),
    checks,
    accepted: checks.every((c) => c.ok),
  }
}
