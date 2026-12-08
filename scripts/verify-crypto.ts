import { createHash, randomBytes } from 'node:crypto'
import { toHex } from '@/shared/crypto/bytes'
import { md5 } from '@/features/hashing/lib/md5'
import { sha256, sha256Trace } from '@/shared/crypto/sha256'

let checked = 0
for (let len = 0; len < 300; len++) {
  const msg = new Uint8Array(randomBytes(len))
  const wantSha = createHash('sha256').update(msg).digest('hex')
  const wantMd5 = createHash('md5').update(msg).digest('hex')
  if (toHex(sha256(msg)) !== wantSha) throw new Error(`sha256 mismatch at ${len}`)
  if (toHex(sha256Trace(msg).digest) !== wantSha) throw new Error(`trace mismatch at ${len}`)
  if (toHex(md5(msg)) !== wantMd5) throw new Error(`md5 mismatch at ${len}`)
  checked++
}
console.log(`ok: ${checked} lengths match node:crypto for sha256, sha256Trace, md5`)

// ---- chapters 2-11 -------------------------------------------------------------------------
import { createECDH, createHmac, createPublicKey, createVerify } from 'node:crypto'
import { bigIntToBytes, fromHex, utf8 } from '@/shared/crypto/bytes'
import { addressStages, checkAddress } from '@/features/wallets/lib/address'
import { base58Decode, base58Encode } from '@/features/wallets/lib/base58'
import { deriveKey, masterKey } from '@/features/wallets/lib/bip32'
import {
  messageNumber,
  recoverFromReusedNonce,
  sign,
  signWithNonce,
  verifyWithWorking,
  deterministicNonce,
} from '@/shared/crypto/ecdsa'
import { hmacSha256, hmacSha512 } from '@/shared/crypto/hmac'
import { buildMerkle, merkleProof, verifyProof } from '@/shared/crypto/merkle'
import { ripemd160 } from '@/features/wallets/lib/ripemd160'
import { SECP256K1_ORDER, publicKey, serializePublicKey } from '@/shared/crypto/secp256k1'
import { sha512 } from '@/shared/crypto/sha512'

function assertEqual(actual: unknown, expected: unknown, what: string) {
  if (actual !== expected)
    throw new Error(`${what}: got ${String(actual)}, wanted ${String(expected)}`)
}

for (let len = 0; len < 300; len += 7) {
  const msg = new Uint8Array(randomBytes(len))
  assertEqual(
    toHex(sha512(msg)),
    createHash('sha512').update(msg).digest('hex'),
    `sha512 at ${len}`,
  )
  const key = new Uint8Array(randomBytes(len % 90))
  assertEqual(
    toHex(hmacSha256(key, msg)),
    createHmac('sha256', key).update(msg).digest('hex'),
    'hmac256',
  )
  assertEqual(
    toHex(hmacSha512(key, msg)),
    createHmac('sha512', key).update(msg).digest('hex'),
    'hmac512',
  )
}
assertEqual(
  toHex(ripemd160(utf8(''))),
  '9c1185a5c5e9fc54612808977ee8f548b2258d31',
  'ripemd160 empty',
)
assertEqual(
  toHex(ripemd160(utf8('abc'))),
  '8eb208f7e05d987a9b044a8e98c6b087f15a0bfc',
  'ripemd160 abc',
)
const roundTrip = new Uint8Array([0, 0, 1, 2, 255, 128])
assertEqual(
  toHex(base58Decode(base58Encode(roundTrip)) ?? new Uint8Array()),
  toHex(roundTrip),
  'base58',
)

// Public keys against Node's OpenSSL.
for (let i = 0; i < 5; i++) {
  const d = (BigInt(`0x${randomBytes(32).toString('hex')}`) % (SECP256K1_ORDER - 1n)) + 1n
  const ecdh = createECDH('secp256k1')
  ecdh.setPrivateKey(Buffer.from(bigIntToBytes(d, 32)))
  assertEqual(
    toHex(serializePublicKey(publicKey(d), false)),
    ecdh.getPublicKey('hex', 'uncompressed'),
    'pubkey',
  )
  assertEqual(
    toHex(serializePublicKey(publicKey(d), true)),
    ecdh.getPublicKey('hex', 'compressed'),
    'pubkey compressed',
  )
}
assertEqual(
  publicKey(2n).x.toString(16),
  'c6047f9441ed7d6d3045406e95c07cd85c778e4b8cef3ca7abac09b95c709ee5',
  '2G.x',
)

// Our signatures verified by OpenSSL, and OpenSSL-compatible DER.
function derInt(n: bigint): number[] {
  const bytes = [...bigIntToBytes(n, 32)]
  while (bytes.length > 1 && bytes[0] === 0) bytes.shift()
  if (bytes[0] >= 0x80) bytes.unshift(0)
  return [0x02, bytes.length, ...bytes]
}
for (let i = 0; i < 3; i++) {
  const d = (BigInt(`0x${randomBytes(32).toString('hex')}`) % (SECP256K1_ORDER - 1n)) + 1n
  const message = new Uint8Array(randomBytes(40))
  const z = messageNumber(message)
  const { signature } = sign(d, z)
  const pub = publicKey(d)
  const body = [...derInt(signature.r), ...derInt(signature.s)]
  const der = Buffer.from([0x30, body.length, ...body])
  const key = createPublicKey({
    key: {
      kty: 'EC',
      crv: 'secp256k1',
      x: Buffer.from(bigIntToBytes(pub.x, 32)).toString('base64url'),
      y: Buffer.from(bigIntToBytes(pub.y, 32)).toString('base64url'),
    },
    format: 'jwk',
  })
  const ok = createVerify('sha256').update(message).verify(key, der)
  assertEqual(ok, true, 'node verifies our signature')
  assertEqual(verifyWithWorking(pub, z, signature).valid, true, 'we verify our signature')
  assertEqual(verifyWithWorking(pub, z + 1n, signature).valid, false, 'tampered message rejected')
}
// Known RFC 6979 vector (private key 1, message "Satoshi Nakamoto").
const known = sign(1n, messageNumber(utf8('Satoshi Nakamoto'))).signature
assertEqual(
  known.r.toString(16),
  '934b1ea10a4b3c1757e2b0c017d0b6143ce3c9a7e6a4a49860d7a6ab210ee3d8',
  'rfc6979 r',
)
assertEqual(
  known.s.toString(16),
  '2442ce9d2b916064108014783e923ec36b49743e2ffa1c4496f01a512aafd9e5',
  'rfc6979 s',
)

// Nonce reuse recovers the key.
const dd = 0xc0ffee1234567n
const k = deterministicNonce(dd, 5n)
const zz1 = messageNumber(utf8('pay alice 1'))
const zz2 = messageNumber(utf8('pay mallory 100'))
const w1 = signWithNonce(dd, zz1, k).signature
const w2 = signWithNonce(dd, zz2, k).signature
assertEqual(
  recoverFromReusedNonce(publicKey(dd), { z: zz1, signature: w1 }, { z: zz2, signature: w2 })
    ?.privateKey,
  dd,
  'nonce reuse',
)

// Merkle proofs.
const tree = buildMerkle(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'])
for (let i = 0; i < 8; i++) {
  assertEqual(
    verifyProof('abcdefgh'[i], merkleProof(tree, i), tree.root).valid,
    true,
    `merkle proof ${i}`,
  )
}
assertEqual(verifyProof('x', merkleProof(tree, 3), tree.root).valid, false, 'merkle tamper')

// Addresses: the well-known address of private key 1 (compressed).
const stages = addressStages(serializePublicKey(publicKey(1n), true))
assertEqual(
  stages[stages.length - 1].value,
  '1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH',
  'address of key 1',
)
assertEqual(checkAddress('1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH').valid, true, 'address valid')
assertEqual(checkAddress('1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMX').valid, false, 'typo caught')

// BIP 32 test vector 1.
const seed = fromHex('000102030405060708090a0b0c0d0e0f')
const master = masterKey(seed)
assertEqual(
  master.privateKey.toString(16),
  'e8f32e723decf4051aefac8e2c93c9c5b214313817cdb01a1494b917c8436b35',
  'bip32 master',
)
assertEqual(
  deriveKey(seed, "m/0'").privateKey.toString(16),
  'edb2e14f9ee77d26dd93b4ecede8d16ed408ce149b6cd80b0715a2d911a0afea',
  "bip32 m/0'",
)
assertEqual(
  deriveKey(seed, "m/0'/1").privateKey.toString(16),
  '3c6cb8d0f6a264c91ea8b5030fadaa8e538b020f0a387421a12de9319dc93368',
  "bip32 m/0'/1",
)

console.log(
  'ok: sha512, hmac, ripemd160, base58, secp256k1, ECDSA, Merkle, addresses and BIP 32 all check out',
)
