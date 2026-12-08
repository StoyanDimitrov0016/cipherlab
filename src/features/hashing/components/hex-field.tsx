import { Label } from '@/shared/ui/label'
import { Textarea } from '@/shared/ui/textarea'

interface HexFieldProps {
  readonly id: string
  readonly label: string
  readonly value: string
  readonly errors: readonly string[]
  readonly onChange: (value: string) => void
  readonly onBlur: () => void
}

export function HexField({ id, label, value, errors, onChange, onBlur }: HexFieldProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        spellCheck={false}
        aria-invalid={errors.length > 0}
        className="mt-2 h-36 field-sizing-fixed resize-none break-all font-mono text-xs"
      />
      {/* Reserved line: an error appearing must not push the page down. */}
      <p className="mt-1 min-h-4 text-xs text-destructive">{errors.join(' ')}</p>
    </div>
  )
}
