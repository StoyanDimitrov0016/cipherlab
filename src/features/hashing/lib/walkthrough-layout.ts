import { REGISTER_NAMES } from '@/shared/crypto/sha256'
import { word } from '@/shared/crypto/bytes'

export type PaddedByteKind = 'message' | 'marker' | 'zero' | 'length'

export interface PaddedByte {
  readonly hex: string
  readonly kind: PaddedByteKind
}

/** Labels each byte of the padded message: yours, the 0x80 marker, zero fill, or the length field. */
export function classifyPaddedBytes(padded: Uint8Array, messageLength: number): PaddedByte[] {
  return Array.from(padded, (byte, i): PaddedByte => {
    const kind: PaddedByteKind =
      i < messageLength
        ? 'message'
        : i === messageLength
          ? 'marker'
          : i >= padded.length - 8
            ? 'length'
            : 'zero'
    return { hex: byte.toString(16).padStart(2, '0'), kind }
  })
}

export interface RegisterView {
  readonly name: string
  readonly hex: string
  readonly changed: boolean
}

/** Pairs each register a..h with its new value and whether it differs from the round before. */
export function describeRegisters(
  previous: readonly number[],
  next: readonly number[],
): RegisterView[] {
  return REGISTER_NAMES.map((name, i) => ({
    name,
    hex: word(next[i]),
    changed: next[i] !== previous[i],
  }))
}

export interface ScheduleWord {
  readonly index: number
  readonly hex: string
  readonly derived: boolean
}

export function describeSchedule(schedule: readonly number[]): ScheduleWord[] {
  return schedule.map((value, index) => ({ index, hex: word(value), derived: index >= 16 }))
}
