import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { type ChapterPath, type CourseChapter, locateChapter } from '@/shared/course'
import { Eyebrow } from './eyebrow'

interface ChapterLayoutProps {
  readonly chapter: ChapterPath
  readonly children: ReactNode
}

interface NeighbourLinkProps {
  readonly chapter: CourseChapter
  readonly direction: 'previous' | 'next'
}

function NeighbourLink({ chapter, direction }: NeighbourLinkProps) {
  const next = direction === 'next'
  return (
    <Link
      to={chapter.to}
      className={`group flex flex-col gap-1 no-underline ${next ? 'items-end text-right' : 'items-start'}`}
    >
      <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {!next && <ArrowLeft className="size-3.5" aria-hidden />}
        {next ? 'Next' : 'Previous'}
        {next && <ArrowRight className="size-3.5" aria-hidden />}
      </span>
      <span className="text-lg font-semibold group-hover:text-primary">{chapter.title}</span>
    </Link>
  )
}

/** The page frame every chapter shares: heading from the course outline, and previous/next. */
export function ChapterLayout({ chapter: to, children }: ChapterLayoutProps) {
  const { chapter, part, number, previous, next } = locateChapter(to)
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-24 pt-12">
      <Eyebrow>
        Chapter {number} · {part.title}
      </Eyebrow>
      <h1 className="mt-4 text-5xl font-semibold leading-[1.05] sm:text-6xl">{chapter.title}</h1>
      {children}
      <nav aria-label="Chapters" className="mt-24 flex justify-between gap-6 border-t pt-8">
        {previous ? <NeighbourLink chapter={previous} direction="previous" /> : <span />}
        {next ? <NeighbourLink chapter={next} direction="next" /> : <span />}
      </nav>
    </main>
  )
}
