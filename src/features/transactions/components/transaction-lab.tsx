import { Check, X } from 'lucide-react'
import { type Attack, useTransactionLab } from '../hooks/use-transaction-lab'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'

const ATTACKS: readonly { value: Attack; label: string }[] = [
  { value: 'none', label: 'Honest' },
  { value: 'tamper', label: 'Change it after signing' },
  { value: 'forge', label: "Sign with Eve's key" },
  { value: 'double', label: 'Spend it twice' },
  { value: 'inflate', label: 'Print extra coins' },
]

export function TransactionLab() {
  const { attack, setAttack, tx, signatureHex, checks, accepted } = useTransactionLab()
  return (
    <Widget label="Validate a transaction">
      <Caption>Alice owns one coin of 50 and pays Bob · choose what goes wrong</Caption>
      <ToggleGroup
        type="single"
        variant="outline"
        spacing={2}
        value={attack}
        onValueChange={(v) => {
          const picked = ATTACKS.find((a) => a.value === v)
          if (picked) setAttack(picked.value)
        }}
        className="mt-2 flex-wrap"
        aria-label="What goes wrong"
      >
        {ATTACKS.map((a) => (
          <ToggleGroupItem key={a.value} value={a.value}>
            {a.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="mt-6 grid gap-5 border-t pt-6">
        <div className="grid gap-y-1 font-mono text-sm sm:grid-cols-[7rem_1fr] sm:gap-x-4 sm:gap-y-3">
          <Caption>Spends</Caption>
          <p>{tx.inputs.join(', ')} (50)</p>
          <Caption>Pays</Caption>
          <p className="min-h-10">
            {tx.outputs.map((o) => (
              <span key={o.to} className="block">
                {o.amount} → {o.to}
              </span>
            ))}
          </p>
          <Caption>Signature r</Caption>
          <HashText className="text-xs text-foreground/90">{signatureHex}</HashText>
        </div>

        <ul className="grid gap-3 border-t pt-5">
          {checks.map((c) => (
            <li key={c.label} className="grid grid-cols-[1.25rem_1fr] gap-3">
              {c.ok ? (
                <Check className="mt-0.5 size-5 text-primary" aria-label="passed" />
              ) : (
                <X className="mt-0.5 size-5 text-signal" aria-label="failed" />
              )}
              <div>
                <p className="text-sm font-medium">{c.label}</p>
                <p className="min-h-5 text-xs text-muted-foreground">{c.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={`text-2xl font-semibold ${accepted ? 'text-primary' : 'text-signal'}`}>
          {accepted ? 'Accepted by the network' : 'Rejected'}
        </p>
      </div>
    </Widget>
  )
}
