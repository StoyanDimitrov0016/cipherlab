const LEFT_WORD = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2,
  14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3,
  7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
]
const RIGHT_WORD = [
  5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4,
  9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2,
  13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
]
const LEFT_SHIFT = [
  11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9,
  11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9,
  8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6,
]
const RIGHT_SHIFT = [
  8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7,
  6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6,
  14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
]
const LEFT_CONSTANT = [0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e]
const RIGHT_CONSTANT = [0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000]

function rotl(x: number, n: number): number {
  return (x << n) | (x >>> (32 - n))
}

function mixFunction(round: number, x: number, y: number, z: number): number {
  switch (round) {
    case 0:
      return x ^ y ^ z
    case 1:
      return (x & y) | (~x & z)
    case 2:
      return (x | ~y) ^ z
    case 3:
      return (x & z) | (y & ~z)
    default:
      return x ^ (y | ~z)
  }
}

/** RIPEMD-160: the 160-bit hash Bitcoin puts after SHA-256 when making an address. */
export function ripemd160(message: Uint8Array): Uint8Array {
  const zeroBytes = (64 - ((message.length + 9) % 64)) % 64
  const padded = new Uint8Array(message.length + 1 + zeroBytes + 8)
  padded.set(message)
  padded[message.length] = 0x80
  const view = new DataView(padded.buffer)
  view.setUint32(padded.length - 8, (message.length * 8) >>> 0, true)
  view.setUint32(padded.length - 4, Math.floor((message.length * 8) / 2 ** 32), true)

  const h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0]
  for (let offset = 0; offset < padded.length; offset += 64) {
    const x = Array.from({ length: 16 }, (_, i) => view.getUint32(offset + i * 4, true))
    let [al, bl, cl, dl, el] = h
    let [ar, br, cr, dr, er] = h
    for (let j = 0; j < 80; j++) {
      const round = Math.floor(j / 16)
      const left =
        (rotl(
          (al + mixFunction(round, bl, cl, dl) + x[LEFT_WORD[j]] + LEFT_CONSTANT[round]) | 0,
          LEFT_SHIFT[j],
        ) +
          el) |
        0
      al = el
      el = dl
      dl = rotl(cl, 10)
      cl = bl
      bl = left
      const right =
        (rotl(
          (ar + mixFunction(4 - round, br, cr, dr) + x[RIGHT_WORD[j]] + RIGHT_CONSTANT[round]) | 0,
          RIGHT_SHIFT[j],
        ) +
          er) |
        0
      ar = er
      er = dr
      dr = rotl(cr, 10)
      cr = br
      br = right
    }
    const t = (h[1] + cl + dr) | 0
    h[1] = (h[2] + dl + er) | 0
    h[2] = (h[3] + el + ar) | 0
    h[3] = (h[4] + al + br) | 0
    h[4] = (h[0] + bl + cr) | 0
    h[0] = t
  }
  const out = new Uint8Array(20)
  const outView = new DataView(out.buffer)
  h.forEach((word, i) => outView.setUint32(i * 4, word >>> 0, true))
  return out
}
