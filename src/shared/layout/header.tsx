import { Link } from '@tanstack/react-router'
import { Hash } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground"
          >
            <Hash className="size-4" />
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">
            Cryptography, by hand
          </span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: 'text-foreground' }}
          >
            Contents
          </Link>
        </div>
      </nav>
    </header>
  )
}
