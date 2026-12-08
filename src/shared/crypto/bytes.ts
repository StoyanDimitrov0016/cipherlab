const encoder = new TextEncoder()

export function utf8(text: string): Uint8Array {
  return encoder.encode(text)
}

export function toHex(bytes: Uint8Array): string {
  let out = ''
  for (const b of bytes) out += b.toString(16).padStart(2, '0')
  return out
}

export function word(n: number): string {
  return (n >>> 0).toString(16).padStart(8, '0')
}

/** Parses an even-length hex string. The caller is expected to have validated it. */
export function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i++) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

/** Expands bytes into an array of bits, most significant bit first. */
export function toBits(bytes: Uint8Array): boolean[] {
  const bits: boolean[] = []
  for (const b of bytes) {
    for (let i = 7; i >= 0; i--) bits.push(((b >> i) & 1) === 1)
  }
  return bits
}

export function popcount32(n: number): number {
  let v = n >>> 0
  v -= (v >>> 1) & 0x55555555
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333)
  return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24
}

/** Number of bit positions in which two equal-length byte arrays differ. */
export function hammingDistance(a: Uint8Array, b: Uint8Array): number {
  let d = 0
  for (let i = 0; i < a.length; i++) d += popcount32(a[i] ^ b[i])
  return d
}

/** The four bits (most significant first) behind one hex character. */
export function nibbleBits(hexChar: string): boolean[] {
  const n = Number.parseInt(hexChar, 16)
  return [8, 4, 2, 1].map((weight) => (n & weight) !== 0)
}

export function bytesToBigInt(bytes: Uint8Array): bigint {
  let n = 0n
  for (const b of bytes) n = (n << 8n) | BigInt(b)
  return n
}

/** Big-endian bytes of a non-negative integer, left-padded with zeros to `length` bytes. */
export function bigIntToBytes(n: bigint, length: number): Uint8Array {
  const out = new Uint8Array(length)
  let rest = n
  for (let i = length - 1; i >= 0; i--) {
    out[i] = Number(rest & 0xffn)
    rest >>= 8n
  }
  return out
}

export function concatBytes(...parts: readonly Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((len, p) => len + p.length, 0))
  let offset = 0
  for (const p of parts) {
    out.set(p, offset)
    offset += p.length
  }
  return out
}
