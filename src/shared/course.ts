import {
  Binary,
  Bitcoin,
  Blocks,
  Dices,
  Handshake,
  Hash,
  KeyRound,
  Network,
  PenLine,
  Spline,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type ChapterPath =
  | '/hashing'
  | '/randomness'
  | '/modular-arithmetic'
  | '/elliptic-curves'
  | '/merkle-trees'
  | '/keys'
  | '/signatures'
  | '/key-exchange'
  | '/wallets'
  | '/transactions'
  | '/blocks'

export interface CourseChapter {
  readonly title: string
  readonly blurb: string
  readonly icon: LucideIcon
  readonly to: ChapterPath
}

export interface CoursePart {
  readonly title: string
  readonly summary: string
  readonly chapters: readonly CourseChapter[]
}

/**
 * Primitives first, each on its own. Only once they are all in hand do we combine them
 * into Bitcoin, so every Bitcoin step reads as "you already know these pieces".
 */
export const COURSE: readonly CoursePart[] = [
  {
    title: 'Part 1: Primitives',
    summary: 'The building blocks, one at a time.',
    chapters: [
      {
        title: 'Hashing',
        blurb:
          'Watch SHA-256 turn any text into a fingerprint, round by round. See why one flipped bit changes everything, and why collisions must exist.',
        icon: Hash,
        to: '/hashing',
      },
      {
        title: 'Randomness & entropy',
        blurb:
          'What makes a secret unguessable, how to measure it, and why bad randomness breaks everything.',
        icon: Dices,
        to: '/randomness',
      },
      {
        title: 'Modular arithmetic',
        blurb: 'Clock maths: the wrap-around number system every curve in this course lives in.',
        icon: Binary,
        to: '/modular-arithmetic',
      },
      {
        title: 'Elliptic curves',
        blurb:
          'Points on a curve, how to add them, and why multiplying is easy but undoing it is not.',
        icon: Spline,
        to: '/elliptic-curves',
      },
      {
        title: 'Merkle trees',
        blurb: 'How one hash can stand for a million items, and prove any single one belongs.',
        icon: Network,
        to: '/merkle-trees',
      },
    ],
  },
  {
    title: 'Part 2: Keys, signatures & secrets',
    summary: 'Using the primitives to prove who you are and to keep things private.',
    chapters: [
      {
        title: 'Public & private keys',
        blurb:
          'A secret number, a public point derived from it, and why nobody can run it backwards.',
        icon: KeyRound,
        to: '/keys',
      },
      {
        title: 'Signatures & verification',
        blurb:
          'How a signature proves you wrote something without revealing your key, and how anyone can check it.',
        icon: PenLine,
        to: '/signatures',
      },
      {
        title: 'Key exchange & encryption',
        blurb: 'Agreeing on a shared secret over an open channel, then locking messages with it.',
        icon: Handshake,
        to: '/key-exchange',
      },
    ],
  },
  {
    title: 'Part 3: Cryptocurrencies',
    summary:
      'Everything above put to work. Bitcoin serves as the worked example of keys, hashes and signatures combined into a working system.',
    chapters: [
      {
        title: 'Addresses & wallets',
        blurb: 'Seed phrases, derivation paths and addresses: keys and hashes working together.',
        icon: Wallet,
        to: '/wallets',
      },
      {
        title: 'Transactions',
        blurb: 'Coins as signed instructions: who can spend what, and how everyone verifies it.',
        icon: Bitcoin,
        to: '/transactions',
      },
      {
        title: 'Blocks, chains & mining',
        blurb: 'Hash-linked history and proof of work: why rewriting the past is so expensive.',
        icon: Blocks,
        to: '/blocks',
      },
    ],
  },
]

export interface NumberedPart {
  readonly title: string
  readonly summary: string
  readonly chapters: readonly CourseChapter[]
  /** Chapter number of this part's first chapter, counted across the whole course. */
  readonly firstNumber: number
}

/** The course with running chapter numbers, so views need no counters of their own. */
export const NUMBERED_COURSE: readonly NumberedPart[] = COURSE.map((part, i) => ({
  title: part.title,
  summary: part.summary,
  chapters: part.chapters,
  firstNumber: 1 + COURSE.slice(0, i).reduce((count, p) => count + p.chapters.length, 0),
}))

export interface ChapterLocation {
  readonly chapter: CourseChapter
  readonly part: NumberedPart
  /** 1-based position in the whole course. */
  readonly number: number
  readonly previous: CourseChapter | null
  readonly next: CourseChapter | null
}

const ALL_CHAPTERS: readonly CourseChapter[] = COURSE.flatMap((part) => part.chapters)

/** Where a chapter sits in the course, and its neighbours for the previous/next links. */
export function locateChapter(to: ChapterPath): ChapterLocation {
  const index = ALL_CHAPTERS.findIndex((c) => c.to === to)
  const part = NUMBERED_COURSE.find((p) => p.chapters.some((c) => c.to === to))
  if (part === undefined) throw new Error(`unknown chapter ${to}`)
  return {
    chapter: ALL_CHAPTERS[index],
    part,
    number: index + 1,
    previous: ALL_CHAPTERS[index - 1] ?? null,
    next: ALL_CHAPTERS[index + 1] ?? null,
  }
}
