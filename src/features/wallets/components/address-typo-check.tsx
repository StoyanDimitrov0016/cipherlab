import { RotateCcw, Shuffle } from 'lucide-react'
import { useAddressTypo } from '../hooks/use-address-typo'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { Widget } from '@/shared/lesson/widget'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'

export function AddressTypoCheck() {
  const { address, setAddress, result, reset, typo } = useAddressTypo({
    initialAddress: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
  })
  return (
    <Widget label="Catch a mistyped address">
      <MessageFieldHeader htmlFor="typo-address" label="Address" />
      <Input
        id="typo-address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="mt-2 font-mono"
        spellCheck={false}
        aria-invalid={!result.valid}
      />
      <div className="mt-3 flex gap-2">
        <Button variant="outline" size="sm" onClick={typo}>
          <Shuffle aria-hidden /> Introduce a typo
        </Button>
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw aria-hidden /> Restore
        </Button>
      </div>
      <div className="mt-6 border-t pt-6">
        <p className={`text-2xl font-semibold ${result.valid ? 'text-primary' : 'text-signal'}`}>
          {result.valid ? 'Valid address' : 'Rejected'}
        </p>
        <p className="mt-1 min-h-10 text-sm text-muted-foreground">{result.reason}</p>
      </div>
    </Widget>
  )
}
