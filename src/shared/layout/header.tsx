import { Link } from '@tanstack/react-router'
import { BrandMark } from './brand-mark'
import { ChapterMenu } from './chapter-menu'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-2">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <BrandMark className="size-6" />
          <span className="text-base font-semibold tracking-tight text-foreground">Cipherlab</span>
        </Link>
        <ChapterMenu />
      </nav>
    </header>
  )
}
