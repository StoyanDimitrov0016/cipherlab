import { useNonceReuse } from '../hooks/use-nonce-reuse'
import { Caption } from '@/shared/lesson/caption'
import { HexDiff } from '@/shared/lesson/hex-diff'
import { Widget } from '@/shared/lesson/widget'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'

function hex64(n: bigint) {
  return n.toString(16).padStart(64, '0')
}

export function NonceReuseAttack() {
  const { reuse, setReuse, messages, signatures, recovered, privateKey } = useNonceReuse()
  return (
    <Widget label="What happens when a signer reuses a nonce">
      <p className="mb-2 text-sm text-muted-foreground">
        How the signer chooses k for each message
      </p>
      <ToggleGroup
        type="single"
        variant="outline"
        value={reuse ? 'reuse' : 'fresh'}
        onValueChange={(v) => v !== '' && setReuse(v === 'reuse')}
      >
        <ToggleGroupItem value="fresh">A fresh k each time</ToggleGroupItem>
        <ToggleGroupItem value="reuse">The same k twice</ToggleGroupItem>
      </ToggleGroup>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {messages.map((message, i) => (
          <div key={message}>
            <Caption>
              Message {i + 1}: “{message}”
            </Caption>
            <p className="mt-2 text-xs text-muted-foreground">r</p>
            <HexDiff
              hex={hex64(signatures[i].signature.r)}
              against={hex64(signatures[1 - i].signature.r)}
            />
            <p className="mt-2 text-xs text-muted-foreground">s</p>
            <HexDiff hex={hex64(signatures[i].signature.s)} />
          </div>
        ))}
      </div>
      <p className="mt-3 min-h-5 text-sm text-muted-foreground">
        {reuse
          ? 'Both signatures have the same r (nothing is amber): the observer now knows k was reused.'
          : 'The two r values differ (amber). Nothing links the signatures to each other.'}
      </p>

      <div className="mt-6 border-t pt-6">
        <Caption>The observer's attack: solve two equations for k, then d</Caption>
        <p className="mt-2 font-mono text-xs leading-6 text-muted-foreground">
          k = (z₁ − z₂) / (s₁ − s₂) mod n
          <br />
          d = (s₁·k − z₁) / r mod n
        </p>
        <p className="mt-4 text-xs text-muted-foreground">Recovered private key</p>
        <HexDiff
          hex={recovered === null ? '·'.repeat(64) : hex64(recovered.privateKey)}
          against={hex64(privateKey)}
        />
        <p className="mt-2 min-h-5 text-sm">
          {recovered === null ? (
            <span className="text-muted-foreground">
              The equations have no consistent answer: the attack fails, the key stays safe.
            </span>
          ) : (
            <span className="text-signal">
              The signer's private key, recovered from public data alone.
            </span>
          )}
        </p>
      </div>
    </Widget>
  )
}
