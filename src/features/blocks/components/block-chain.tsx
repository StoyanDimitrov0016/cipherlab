import { Check, Pickaxe, RotateCcw, X } from 'lucide-react'
import { useBlockChain } from '../hooks/use-block-chain'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { Widget } from '@/shared/lesson/widget'
import { Button } from '@/shared/ui/button'
import { Textarea } from '@/shared/ui/textarea'
import { TARGET_ZEROS } from '../lib/block'

const INITIAL = [
  'Alice pays Bob 5\nCarol pays Dave 2',
  'Bob pays Erin 1\nDave pays Alice 3',
  'Erin pays Frank 4\nFrank pays Carol 1',
]

export function BlockChain() {
  const { drafts, chain, lastWork, edit, mine, reset } = useBlockChain({
    initialTransactions: INITIAL,
  })
  return (
    <Widget label="A chain of mined blocks">
      <div className="flex justify-end">
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw aria-hidden /> Reset
        </Button>
      </div>
      <ol className="mt-6 grid gap-8">
        {chain.map(({ previousHash, view, valid }, i) => (
          <li key={drafts[i].id} className="grid gap-4 border-t pt-6 md:grid-cols-[1fr_1.4fr]">
            <div>
              <Caption>Block {i + 1} · transactions</Caption>
              <Textarea
                aria-label={`Transactions of block ${i + 1}`}
                value={drafts[i].transactions}
                onChange={(e) => edit(i, e.target.value)}
                className="mt-2 h-24 resize-none font-mono text-xs"
                spellCheck={false}
              />
            </div>
            <div className="grid content-start gap-3">
              <div>
                <Caption>Previous hash</Caption>
                <HashText className="text-xs text-muted-foreground">{previousHash}</HashText>
              </div>
              <div>
                <Caption>Merkle root of transactions</Caption>
                <HashText className="text-xs text-foreground/90">{view.merkleRoot}</HashText>
              </div>
              <div>
                <Caption>Block hash · nonce {drafts[i].nonce.toLocaleString()}</Caption>
                <HashText className="text-xs">
                  <span className="text-primary">{view.hash.slice(0, TARGET_ZEROS)}</span>
                  <span className={valid ? 'text-foreground/90' : 'text-signal'}>
                    {view.hash.slice(TARGET_ZEROS)}
                  </span>
                </HashText>
              </div>
              <div className="flex items-center justify-between gap-3">
                <p
                  className={`flex items-center gap-2 text-sm font-medium ${valid ? 'text-primary' : 'text-signal'}`}
                >
                  {valid ? (
                    <Check className="size-4" aria-hidden />
                  ) : (
                    <X className="size-4" aria-hidden />
                  )}
                  {valid ? 'Valid' : view.meetsTarget ? 'Broken by an earlier block' : 'Not mined'}
                </p>
                <Button variant="outline" size="sm" onClick={() => mine(i)}>
                  <Pickaxe aria-hidden /> Mine
                </Button>
              </div>
              <p className="min-h-4 text-xs text-muted-foreground">
                {lastWork?.index === i
                  ? `Found after ${lastWork.attempts.toLocaleString()} hashes.`
                  : ''}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Widget>
  )
}
