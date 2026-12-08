import { Link } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'
import { NUMBERED_COURSE } from '@/shared/course'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'

/** Every chapter, grouped by part, from anywhere in the course. */
export function ChapterMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5 text-sm font-medium">
          Chapters
          <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {NUMBERED_COURSE.map((part, partIndex) => (
          <div key={part.title}>
            {partIndex > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel>{part.title}</DropdownMenuLabel>
            {part.chapters.map((chapter, i) => (
              <DropdownMenuItem key={chapter.to} asChild>
                <Link
                  to={chapter.to}
                  className="no-underline"
                  activeProps={{ className: 'text-primary', 'aria-current': 'page' }}
                >
                  <span className="w-5 font-mono text-xs text-muted-foreground">
                    {String(part.firstNumber + i).padStart(2, '0')}
                  </span>
                  {chapter.title}
                </Link>
              </DropdownMenuItem>
            ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
