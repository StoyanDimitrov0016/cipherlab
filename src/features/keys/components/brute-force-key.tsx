import { Swords } from 'lucide-react'
import { useBruteForceKey } from '../hooks/use-brute-force-key'
import { describeDuration } from '@/shared/crypto/entropy'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { Button } from '@/shared/ui/button'

export function BruteForceKey() {
  const { bits, setBits, secret, result, attack } = useBruteForceKey()
  const perSecond =
    result === null ? null : result.tries / Math.max(result.milliseconds / 1000, 1e-6)
  const fullSeconds = perSecond === null ? null : 2 ** 255 / perSecond
  return (
    <Widget label="Recover a private key by brute force">
      <LabeledSlider
        id="brute-bits"
        label={
          <>
            Secret key size: <span className="font-mono text-foreground">{bits}</span> bits (instead
            of 256), so{' '}
            <span className="font-mono text-foreground">{(2 ** bits).toLocaleString()}</span>{' '}
            possible keys
          </>
        }
        min={8}
        max={15}
        value={bits}
        onChange={setBits}
      />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button onClick={attack}>
          <Swords />
          Pick a secret and attack its public key
        </Button>
        <p className="text-sm text-muted-foreground">
          The attacker only sees the public key and computes G, 2G, 3G … until one matches.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
        <Stat label="Secret was" value={secret === null ? '–' : secret.toLocaleString()} />
        <Stat
          label="Points computed"
          value={result === null ? '–' : result.tries.toLocaleString()}
          tone="signal"
        />
        <Stat
          label="Time"
          value={result === null ? '–' : `${Math.round(result.milliseconds)} ms`}
        />
        <Stat
          label="Same speed, 256-bit key"
          value={fullSeconds === null ? '–' : describeDuration(fullSeconds)}
        />
      </div>
    </Widget>
  )
}
