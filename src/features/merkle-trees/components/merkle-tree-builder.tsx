import { RotateCcw } from 'lucide-react'
import { useMerkleTree } from '../hooks/use-merkle-tree'
import { Caption } from '@/shared/lesson/caption'
import { Widget } from '@/shared/lesson/widget'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { MerkleNode } from './merkle-node'

export const MERKLE_LEAVES = [
  'Alice pays Bob 5',
  'Bob pays Carol 2',
  'Carol pays Dave 1',
  'Dave pays Erin 3',
  'Erin pays Frank 4',
  'Frank pays Grace 2',
  'Grace pays Heidi 1',
  'Heidi pays Alice 6',
]

const LEVEL_NAMES = ['Leaf hashes', 'Pairs', 'Quarters', 'Root']

export function MerkleTreeBuilder() {
  const { leaves, editLeaf, reset, tree, changed, edited } = useMerkleTree({
    initialLeaves: MERKLE_LEAVES,
  })
  const depth = tree.levels.length
  return (
    <Widget label="Build a Merkle tree from eight items">
      <div className="grid gap-5">
        {tree.levels.toReversed().map((level, reversed) => {
          const l = depth - 1 - reversed
          return (
            <div key={l}>
              <Caption>
                {l === depth - 1 ? 'Root · covers everything' : (LEVEL_NAMES[l] ?? `Level ${l}`)}
              </Caption>
              <div className="mt-2 grid grid-cols-8">
                {level.map((hash, i) => (
                  <MerkleNode
                    // oxlint-disable-next-line react/no-array-index-key -- position in the tree is the identity
                    key={i}
                    hash={hash}
                    changed={changed[l][i]}
                    span={2 ** l}
                  />
                ))}
              </div>
            </div>
          )
        })}
        <div>
          <Caption>The items · edit any of them</Caption>
          <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {leaves.map((leaf, i) => (
              <Input
                // oxlint-disable-next-line react/no-array-index-key -- leaf position is the identity
                key={i}
                aria-label={`Item ${i + 1}`}
                value={leaf}
                onChange={(e) => editLeaf(i, e.target.value)}
                className="font-mono text-xs"
                spellCheck={false}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 flex min-h-9 flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>
          {edited
            ? 'Amber hashes changed: exactly the path from your edit up to the root.'
            : 'Nothing edited yet. Change a letter in any item.'}
        </p>
        <Button type="button" size="sm" variant="outline" disabled={!edited} onClick={reset}>
          <RotateCcw />
          Undo edits
        </Button>
      </div>
    </Widget>
  )
}
