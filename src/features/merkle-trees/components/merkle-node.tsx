interface MerkleNodeProps {
  readonly hash: string
  readonly changed: boolean
  /** How many leaf columns this node spans. */
  readonly span: number
}

/** One hash in the tree, shortened to 8 characters. Amber when it differs from the original. */
export function MerkleNode({ hash, changed, span }: MerkleNodeProps) {
  return (
    <div style={{ gridColumn: `span ${span}` }} className="px-1">
      <p
        title={hash}
        className={`rounded-md border px-1 py-1.5 text-center font-mono text-[11px] ${
          changed ? 'border-signal/60 text-signal' : 'text-muted-foreground'
        }`}
      >
        {hash.slice(0, 8)}
      </p>
    </div>
  )
}
