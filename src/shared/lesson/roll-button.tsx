import { Dices } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/ui/tooltip'

interface RollButtonProps {
  /** Accessible name and tooltip, e.g. "Roll an example message". */
  readonly label: string
  readonly onRoll: () => void
}

/** The bare dice icon: sits beside a field label, lights up softly on hover and darker on press. */
export function RollButton({ label, onRoll }: RollButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          className="text-muted-foreground hover:bg-accent hover:text-foreground active:bg-muted active:text-foreground dark:hover:bg-accent dark:active:bg-muted"
          size="icon-xs"
          variant="ghost"
          aria-label={label}
          onClick={onRoll}
        >
          <Dices className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}
