import { useEcdh } from '../hooks/use-ecdh'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { HexDiff } from '@/shared/lesson/hex-diff'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { RollButton } from '@/shared/lesson/roll-button'
import { Widget } from '@/shared/lesson/widget'
import { Input } from '@/shared/ui/input'

const BLANK = '·'.repeat(64)
function hex64(n: bigint | null) {
  return n === null ? BLANK : n.toString(16).padStart(64, '0')
}

export function EcdhDemo() {
  const {
    aliceText,
    setAliceText,
    bobText,
    setBobText,
    rollAlice,
    rollBob,
    alicePublicHex,
    bobPublicHex,
    aliceSecret,
    bobSecret,
  } = useEcdh({
    initialAlice: '2b8e4a91c05d7f3361e9a4b87c2d0f15a39e6b4c7d81f0e25a3c9b6d4e170f82',
    initialBob: '7c15e0a3b94d2f68d1a7c35e90b4f6128e3a5d7c0b91f4e6a28d3c5b7f09e164',
  })
  return (
    <Widget label="Agree on a secret with elliptic curves">
      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            id: 'ecdh-alice',
            name: 'Alice',
            text: aliceText,
            set: setAliceText,
            roll: rollAlice,
            pub: alicePublicHex,
          },
          {
            id: 'ecdh-bob',
            name: 'Bob',
            text: bobText,
            set: setBobText,
            roll: rollBob,
            pub: bobPublicHex,
          },
        ].map((person) => (
          <div key={person.id}>
            <MessageFieldHeader htmlFor={person.id} label={`${person.name}'s private key`}>
              <RollButton label={`Roll a random key for ${person.name}`} onRoll={person.roll} />
            </MessageFieldHeader>
            <Input
              id={person.id}
              value={person.text}
              onChange={(e) => person.set(e.target.value)}
              className="mt-2 font-mono text-xs"
              spellCheck={false}
            />
            <div className="mt-3">
              <Caption>{person.name}'s public key (sent in the open)</Caption>
              <HashText className="mt-1 text-xs text-foreground/90">
                {person.pub ?? '·'.repeat(66)}
              </HashText>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 border-t pt-6">
        <div>
          <Caption>Alice computes a·B, keeping its x coordinate</Caption>
          <HexDiff hex={hex64(aliceSecret)} against={hex64(bobSecret)} />
        </div>
        <div>
          <Caption>Bob computes b·A, keeping its x coordinate</Caption>
          <HexDiff hex={hex64(bobSecret)} against={hex64(aliceSecret)} />
        </div>
        <p className="min-h-5 text-sm text-muted-foreground">
          {aliceSecret !== null && aliceSecret === bobSecret
            ? 'Identical, and neither private key was ever sent. An eavesdropper saw only the two public keys.'
            : 'Enter two valid private keys to compare.'}
        </p>
      </div>
    </Widget>
  )
}
