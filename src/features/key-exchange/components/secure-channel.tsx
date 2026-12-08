import { useSecureChannel } from '../hooks/use-secure-channel'
import { MESSAGE_PRESETS } from '@/shared/lesson/presets'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { PresetDice } from '@/shared/lesson/preset-dice'
import { RollButton } from '@/shared/lesson/roll-button'
import { Widget } from '@/shared/lesson/widget'
import { Input } from '@/shared/ui/input'

export function SecureChannel() {
  const { message, setMessage, rerollEve, keyHex, ciphertextHex, bobReads, eveReads } =
    useSecureChannel({
      initialMessage: 'Meet at noon. Bring the key.',
    })
  return (
    <Widget label="Encrypt a message with the shared secret">
      <MessageFieldHeader htmlFor="channel-message" label="Alice's message to Bob">
        <PresetDice presets={MESSAGE_PRESETS} current={message} onPick={setMessage} />
      </MessageFieldHeader>
      <Input
        id="channel-message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="mt-2 font-mono"
        spellCheck={false}
      />
      <div className="mt-6 grid gap-5">
        <div>
          <Caption>Shared key = SHA-256 of the ECDH secret (never sent)</Caption>
          <HashText className="mt-1 text-foreground/90">{keyHex}</HashText>
        </div>
        <div>
          <Caption>What travels over the wire: message XOR keystream</Caption>
          <HashText className="mt-1 text-primary">{ciphertextHex}</HashText>
        </div>
        <div className="grid gap-5 border-t pt-5 md:grid-cols-2">
          <div>
            <div className="flex min-h-6 items-center">
              <Caption>Bob decrypts with his half of the exchange</Caption>
            </div>
            <p className="mt-1 min-h-6 break-all font-mono text-sm text-foreground">{bobReads}</p>
          </div>
          <div>
            <div className="flex min-h-6 items-center gap-2">
              <Caption>Eve tries a key of her own</Caption>
              <RollButton label="Give Eve a different guess" onRoll={rerollEve} />
            </div>
            <p className="mt-1 min-h-6 break-all font-mono text-sm text-signal">{eveReads}</p>
          </div>
        </div>
      </div>
    </Widget>
  )
}
