import { useHdWallet } from '../hooks/use-hd-wallet'
import { HashText } from '@/shared/lesson/hash-text'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { Widget } from '@/shared/lesson/widget'
import { Input } from '@/shared/ui/input'

export function HdWallet() {
  const { seed, setSeed, accounts, pending } = useHdWallet({
    initialSeed: 'correct horse battery staple',
  })
  return (
    <Widget label="One seed, many addresses">
      <MessageFieldHeader htmlFor="wallet-seed" label="Seed (any text, for this demo)" />
      <Input
        id="wallet-seed"
        value={seed}
        onChange={(e) => setSeed(e.target.value)}
        className="mt-2 font-mono"
        spellCheck={false}
      />
      <ul className={`mt-6 grid gap-4 border-t pt-6 ${pending ? 'opacity-60' : ''}`}>
        {accounts.map(({ path, address }) => (
          <li key={path} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <p className="font-mono text-xs text-muted-foreground">{path}</p>
            <HashText className="text-sm text-primary">{address}</HashText>
          </li>
        ))}
      </ul>
    </Widget>
  )
}
