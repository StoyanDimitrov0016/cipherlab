import { useDistribution } from '../hooks/use-distribution'
import { hashFlavourSchema } from '../lib/distribution'
import { Slider } from '@/shared/ui/slider'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { Histogram } from '@/shared/lesson/histogram'
import { Widget } from '@/shared/lesson/widget'
import { WidgetStage } from '@/shared/lesson/widget-stage'

const BUCKETS = 32

export function Distribution() {
  const { samples, setSamples, flavour, setFlavour, counts, expected } = useDistribution({
    initialSamples: 4000,
    buckets: BUCKETS,
  })
  return (
    <Widget label="Spread of the 1st output byte over item-0, item-1, item-2 …">
      <div className="grid gap-8">
        <div>
          <ToggleGroup
            type="single"
            variant="outline"
            value={flavour}
            onValueChange={(v) => {
              const parsed = hashFlavourSchema.safeParse(v)
              if (parsed.success) setFlavour(parsed.data)
            }}
          >
            <ToggleGroupItem value="sha256">SHA-256</ToggleGroupItem>
            <ToggleGroupItem value="checksum">Naive checksum (add the bytes up)</ToggleGroupItem>
          </ToggleGroup>
          <label htmlFor="dist-samples" className="mt-5 block text-sm text-muted-foreground">
            Inputs hashed:{' '}
            <span className="font-mono text-foreground">{samples.toLocaleString()}</span>
          </label>
          <Slider
            id="dist-samples"
            className="mt-3"
            min={200}
            max={20000}
            step={200}
            value={[samples]}
            onValueChange={([v]) => setSamples(v)}
          />
        </div>
        <WidgetStage title="Where did they land?">
          <Histogram
            counts={counts}
            expected={expected}
            label="How many hashes fell into each of 32 equal slices of the first output byte"
            xLabels={['0x00', '0xff']}
            tone={flavour === 'sha256' ? 'on' : 'signal'}
          />
        </WidgetStage>
      </div>
    </Widget>
  )
}
