import { FEE, useCoinSelection } from '../hooks/use-coin-selection'
import type { Utxo } from '../lib/transaction'
import { Caption } from '@/shared/lesson/caption'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'

const WALLET: readonly Utxo[] = [
  { id: 'a', owner: 'Alice', amount: 50 },
  { id: 'b', owner: 'Alice', amount: 30 },
  { id: 'c', owner: 'Alice', amount: 20 },
  { id: 'd', owner: 'Alice', amount: 10 },
]

export function CoinSelection() {
  const { payment, setPayment, selected, setSelected, totalIn, change, enough } = useCoinSelection({
    wallet: WALLET,
    initialPayment: 35,
    initialSelected: ['a'],
  })
  return (
    <Widget label="Build a payment from coins">
      <Caption>Alice's unspent coins · choose which to spend</Caption>
      <ToggleGroup
        type="multiple"
        variant="outline"
        spacing={2}
        value={[...selected]}
        onValueChange={setSelected}
        className="mt-2 flex-wrap"
      >
        {WALLET.map((u) => (
          <ToggleGroupItem key={u.id} value={u.id} aria-label={`Coin of ${u.amount}`}>
            {u.amount}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="mt-6">
        <LabeledSlider
          id="payment"
          label={
            <>
              Pay Bob: <span className="font-mono text-primary">{payment}</span>
            </>
          }
          min={1}
          max={100}
          value={payment}
          onChange={setPayment}
        />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
        <Stat label="Inputs" value={String(totalIn)} />
        <Stat label="To Bob" value={String(payment)} />
        <Stat label="Fee" value={String(FEE)} />
        <Stat label="Change to Alice" value={enough ? String(change) : '–'} />
      </div>
      <p className="mt-4 min-h-5 text-sm text-muted-foreground">
        {enough
          ? change === 0
            ? 'No change needed: the inputs match the payment and fee exactly.'
            : `The coins are spent whole, so ${change} comes back to Alice as a brand-new coin.`
          : `Short by ${-change}. Select more coins or lower the payment.`}
      </p>
    </Widget>
  )
}
