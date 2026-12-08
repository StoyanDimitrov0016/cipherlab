/** Starter messages for the dice button, so nobody faces an empty text box. */
export const MESSAGE_PRESETS = [
  'Hello, hash!',
  'The quick brown fox jumps over the lazy dog',
  'Pay Alice 5 coins',
  'Pay Alice 500 coins',
  'correct horse battery staple',
  'I promise to pay the bearer on demand',
  'Satoshi',
  'Emoji work too: 🔐🧮',
] as const

/** Short ones, for demos that process every bit or every byte of the message. */
export const SHORT_PRESETS = ['abc', 'hash me', 'Hi!', 'blockchain', 'x', 'coin'] as const

/** A message of 56+ bytes: long enough that SHA-256 needs a second block. */
export const TWO_BLOCK_PRESET =
  'The quick brown fox jumps over the lazy dog, and then does it again'

/** Picks a random preset different from the current text. */
export function pickPreset(presets: readonly string[], current: string): string {
  const others = presets.filter((p) => p !== current)
  return others[Math.floor(Math.random() * others.length)]
}
