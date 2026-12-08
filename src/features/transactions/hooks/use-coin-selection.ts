import { useState } from 'react'
import type { Utxo } from '../lib/transaction'

export const FEE = 1

interface UseCoinSelectionOptions {
  readonly wallet: readonly Utxo[]
  readonly initialPayment: number
  readonly initialSelected: readonly string[]
}

export function useCoinSelection({
  wallet,
  initialPayment,
  initialSelected,
}: UseCoinSelectionOptions) {
  const [payment, setPayment] = useState(initialPayment)
  const [selected, setSelected] = useState<readonly string[]>(initialSelected)
  const totalIn = wallet.filter((u) => selected.includes(u.id)).reduce((s, u) => s + u.amount, 0)
  const change = totalIn - payment - FEE
  return {
    payment,
    setPayment,
    selected,
    setSelected,
    totalIn,
    change,
    enough: change >= 0,
  }
}
