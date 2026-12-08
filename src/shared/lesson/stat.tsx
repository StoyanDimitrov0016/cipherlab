interface StatProps {
  readonly label: string
  readonly value: string
  readonly tone?: 'signal' | 'primary'
}

export function Stat({ label, value, tone }: StatProps) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p
        className={`mt-1 text-3xl font-semibold tabular-nums ${tone === 'signal' ? 'text-signal' : tone === 'primary' ? 'text-primary' : ''}`}
      >
        {value}
      </p>
    </div>
  )
}
