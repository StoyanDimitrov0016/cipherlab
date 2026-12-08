import { Link } from '@tanstack/react-router'
import { Eyebrow } from '@/shared/layout/eyebrow'
import { NUMBERED_COURSE } from '@/shared/course'

export function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-16 sm:py-24">
      <header className="max-w-3xl">
        <Eyebrow>Cryptography, by hand</Eyebrow>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Learn how Bitcoin works by operating each piece yourself.
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground/85">
          Most explanations stop at "it scrambles the data". In this course every idea has a small
          live calculator beside the text: hash a sentence, flip a bit, add two points on a curve,
          forge a signature and watch it fail. Eleven chapters take you from a single hash function
          to a working chain of blocks, using only the pieces you built along the way.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Read in order. Each chapter assumes the ones before it. Everything runs in your browser;
          nothing you type leaves it.
        </p>
      </header>

      <div className="mt-20 grid gap-16">
        {NUMBERED_COURSE.map((part) => (
          <section key={part.title} className="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-12">
            <div>
              <h2 className="text-lg font-semibold">{part.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{part.summary}</p>
            </div>
            <ol className="divide-y border-y">
              {part.chapters.map((chapter, i) => (
                <li key={chapter.title}>
                  <Link
                    to={chapter.to}
                    className="group grid grid-cols-[2.5rem_1fr] gap-2 py-5 no-underline"
                  >
                    <span className="pt-0.5 font-mono text-xs text-muted-foreground">
                      {String(part.firstNumber + i).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block font-semibold group-hover:text-primary group-focus-visible:text-primary">
                        {chapter.title}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                        {chapter.blurb}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  )
}
