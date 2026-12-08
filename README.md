# Cipherlab

_Cryptography, by hand._ An interactive course that builds modern cryptography from scratch, ending with Bitcoin as a worked example. Every idea has a live widget
next to the text, and every number comes from real implementations (SHA-256, MD5, SHA-512, HMAC,
RIPEMD-160, secp256k1, ECDSA, BIP 32, Merkle trees) written in TypeScript with `BigInt` and checked
against Node's `crypto`.

Stack: TanStack Start and Router, React 19 with the React Compiler, Tailwind v4, shadcn, TanStack Charts,
zod, oxlint, oxfmt.

## Run it

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm check        # format check, lint, typecheck, and crypto verification against node:crypto
```

## Layout

```
src/
  routes/             thin TanStack file routes: each renders its feature's page
  features/<chapter>/ page.tsx (the prose), components/, hooks/, lib/ for that chapter only
  shared/
    ui/               shadcn primitives
    lesson/           Widget, Callout, Section, Stat and the other reusable lesson pieces
    layout/           header and chapter layout
    crypto/, math/    primitives used by more than one chapter
    course.ts         the chapter outline
```

A feature imports only from itself and from `src/shared`. An oxlint rule enforces this, so code that two
chapters need must move to `shared`.

## Adding a chapter

1. Add its path and entry to `src/shared/course.ts`.
2. Create `src/features/<name>/page.tsx` (with `components/`, `hooks/` and `lib/` as needed).
3. Add `src/routes/<name>.tsx` that renders the page.
