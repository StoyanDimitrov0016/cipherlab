import { RefreshCw } from 'lucide-react'
import { useRandomKey } from '../hooks/use-random-key'
import { fromHex, toHex } from '@/shared/crypto/bytes'
import { Button } from '@/shared/ui/button'
import { BitGrid } from '@/shared/lesson/bit-grid'
import { BitLegend } from '@/shared/lesson/bit-legend'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'

const FIRST_KEY = fromHex('3b7e72d1a09c4f5ee1c2886b94d07a53f6e1b2c8d4a79035e8fb61c2a4d97e10')

export function RandomKeyGenerator() {
  const { key, ones, generate } = useRandomKey({ initialKey: FIRST_KEY })
  return (
    <Widget label="Generate a random 256-bit key">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={generate}>
          <RefreshCw />
          Generate a new key
        </Button>
        <p className="text-sm text-muted-foreground">
          Drawn from <code>crypto.getRandomValues</code>, your operating system's entropy pool.
        </p>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-start">
        <div>
          <Caption>The key · 32 bytes · 64 hex characters</Caption>
          <HashText className="mt-2 text-primary">{toHex(key)}</HashText>
          <div className="mt-6 grid grid-cols-2 gap-6">
            <Stat label="Bits set to 1" value={`${ones} / 256`} />
            <Stat label="Expected for coin flips" value="128" />
          </div>
        </div>
        <div className="grid gap-3">
          <BitGrid bytes={key} label="The 256 bits of the key" />
          <BitLegend />
        </div>
      </div>
    </Widget>
  )
}
