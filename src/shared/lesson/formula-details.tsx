import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/shared/ui/collapsible'

interface FormulaDetailsProps {
  readonly children: ReactNode
}

/** Optional depth: the exact formulas, folded away so the main story stays readable. */
export function FormulaDetails({ children }: FormulaDetailsProps) {
  return (
    <Collapsible className="group mt-4">
      <CollapsibleTrigger className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
        Show the exact formulas
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-3 rounded-lg border bg-muted/40 p-4 font-mono text-xs leading-6 text-muted-foreground">
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}
