import { Check, X } from 'lucide-react'
import { useMerkleProof } from '../hooks/use-merkle-proof'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'
import { Switch } from '@/shared/ui/switch'
import { Label } from '@/shared/ui/label'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { MERKLE_LEAVES } from './merkle-tree-builder'

function short(hash: string) {
  return hash.slice(0, 10)
}

export function MerkleProofDemo() {
  const {
    leafIndex,
    setLeafIndex,
    tampered,
    setTampered,
    exponent,
    setExponent,
    root,
    proof,
    claimedText,
    check,
  } = useMerkleProof({ leaves: MERKLE_LEAVES })
  return (
    <Widget label="Prove that one item is in the tree">
      <p className="mb-2 text-sm text-muted-foreground">Which item do you want to prove?</p>
      <ToggleGroup
        type="single"
        variant="outline"
        value={String(leafIndex)}
        onValueChange={(v) => v !== '' && setLeafIndex(Number(v))}
        className="flex-wrap"
      >
        {MERKLE_LEAVES.map((_, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- item position is the identity
          <ToggleGroupItem key={i} value={String(i)}>
            {i + 1}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="mt-4 flex items-center gap-3">
        <Switch id="merkle-tamper" checked={tampered} onCheckedChange={setTampered} />
        <Label htmlFor="merkle-tamper" className="text-muted-foreground">
          Claim a slightly different item (add a “0” to it)
        </Label>
      </div>

      <div className="mt-6 grid gap-2 font-mono text-xs">
        <p className="text-muted-foreground">
          item: <span className="text-foreground">“{claimedText}”</span> → hash{' '}
          <span className="text-foreground">{short(check.path[0])}</span>
        </p>
        {proof.map((step, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- step number is the identity
          <p key={i} className="text-muted-foreground">
            sibling {step.siblingOnLeft ? 'on the left' : 'on the right'}{' '}
            <span className="text-foreground">{short(step.sibling)}</span> → combined hash{' '}
            <span className={check.valid ? 'text-foreground' : 'text-signal'}>
              {short(check.path[i + 1])}
            </span>
          </p>
        ))}
        <p className="mt-1 flex min-h-6 items-center gap-2 text-sm">
          {check.valid ? (
            <Check className="size-4 text-primary" />
          ) : (
            <X className="size-4 text-signal" />
          )}
          {check.valid ? (
            <span>
              Reached the published root <span className="font-mono">{short(root)}</span>: the item
              is in the tree.
            </span>
          ) : (
            <span>
              Got{' '}
              <span className="font-mono text-signal">
                {short(check.path[check.path.length - 1])}
              </span>
              , not the root <span className="font-mono">{short(root)}</span>: rejected.
            </span>
          )}
        </p>
      </div>

      <div className="mt-8 border-t pt-6">
        <LabeledSlider
          id="merkle-exponent"
          label={
            <>
              If the tree had 2<sup>{exponent}</sup> ={' '}
              <span className="font-mono text-foreground">{(2 ** exponent).toLocaleString()}</span>{' '}
              items…
            </>
          }
          min={1}
          max={30}
          value={exponent}
          onChange={setExponent}
        />
        <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-3">
          <Stat label="Hashes in a proof" value={String(exponent)} />
          <Stat label="Proof size" value={`${(exponent * 32).toLocaleString()} bytes`} />
          <Stat
            label="Sending every item instead"
            value={`${(2 ** exponent * 32).toLocaleString()}+ bytes`}
          />
        </div>
      </div>
    </Widget>
  )
}
