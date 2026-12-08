import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main className="page-wrap py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl font-semibold">Nothing hashes to this address.</h1>
      <p className="prose-lesson mt-4">That page doesn't exist (yet).</p>
      <Link to="/" className="mt-8 inline-block text-signal underline-offset-4 hover:underline">
        Back to the start
      </Link>
    </main>
  )
}
