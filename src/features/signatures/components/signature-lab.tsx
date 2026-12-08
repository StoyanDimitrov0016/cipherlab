import { Check, X } from 'lucide-react'
import { useSignatureLab } from '../hooks/use-signature-lab'
import { MESSAGE_PRESETS } from '@/shared/lesson/presets'
import { Caption } from '@/shared/lesson/caption'
import { HashText } from '@/shared/lesson/hash-text'
import { HexDiff } from '@/shared/lesson/hex-diff'
import { MessageFieldHeader } from '@/shared/lesson/message-field-header'
import { PresetDice } from '@/shared/lesson/preset-dice'
import { RollButton } from '@/shared/lesson/roll-button'
import { WidgetStage } from '@/shared/lesson/widget-stage'
import { Widget } from '@/shared/lesson/widget'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Switch } from '@/shared/ui/switch'

function hex64(n: bigint) {
  return n.toString(16).padStart(64, '0')
}

export function SignatureLab() {
  const {
    keyText,
    setKeyText,
    rollKey,
    message,
    setMessage,
    receivedMessage,
    setReceived,
    signatureTampered,
    setSignatureTampered,
    z,
    signing,
    check,
    publicPoint,
  } = useSignatureLab({
    initialKey: '5ae7c4b1d60f3392e8a1f47c0b9d25e6c13a70f8d4b92e6a05c71f3d8e2b4a96',
    initialMessage: 'Pay Bob 5 coins',
  })
  const verified = check?.valid === true

  return (
    <Widget label="Sign a message, then verify it">
      <WidgetStage title="Sign (with the private key)">
        <div className="grid gap-5">
          <div>
            <MessageFieldHeader htmlFor="sig-key" label="Private key">
              <RollButton label="Roll a random private key" onRoll={rollKey} />
            </MessageFieldHeader>
            <Input
              id="sig-key"
              value={keyText}
              onChange={(e) => setKeyText(e.target.value)}
              className="mt-2 font-mono text-xs"
              spellCheck={false}
              aria-invalid={signing === null}
            />
          </div>
          <div>
            <MessageFieldHeader htmlFor="sig-message" label="Message to sign">
              <PresetDice presets={MESSAGE_PRESETS} current={message} onPick={setMessage} />
            </MessageFieldHeader>
            <Input
              id="sig-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 font-mono"
              spellCheck={false}
            />
          </div>
          <div className="grid gap-4">
            <div>
              <Caption>1 · z = SHA-256(message)</Caption>
              <HashText className="mt-1 text-foreground/90">{hex64(z)}</HashText>
            </div>
            <div>
              <Caption>2 · random nonce k, then r = x-coordinate of k·G</Caption>
              <HashText className="mt-1 text-primary">
                {signing ? hex64(signing.signature.r) : '·'.repeat(64)}
              </HashText>
            </div>
            <div>
              <Caption>3 · s = k⁻¹ (z + r·d) mod n</Caption>
              <HashText className="mt-1 text-primary">
                {signing ? hex64(signing.signature.s) : '·'.repeat(64)}
              </HashText>
            </div>
            <p className="text-sm text-muted-foreground">
              The signature is the pair (r, s). The private key and k never leave the signer.
            </p>
          </div>
        </div>
      </WidgetStage>

      <div className="mt-8" />
      <WidgetStage title="Verify (with only the public key)">
        <div className="grid gap-5">
          <div>
            <Label htmlFor="sig-received" className="text-muted-foreground">
              Message as the verifier received it
            </Label>
            <Input
              id="sig-received"
              value={receivedMessage}
              onChange={(e) => setReceived(e.target.value)}
              className="mt-2 font-mono"
              spellCheck={false}
            />
          </div>
          <div className="flex items-center gap-3">
            <Switch
              id="sig-tamper"
              checked={signatureTampered}
              onCheckedChange={setSignatureTampered}
            />
            <Label htmlFor="sig-tamper" className="text-muted-foreground">
              Corrupt the signature (add 1 to s)
            </Label>
          </div>
          <div className="grid gap-4">
            <div>
              <Caption>Public key Q · x</Caption>
              <HashText className="mt-1 text-foreground/90">
                {publicPoint ? hex64(publicPoint.x) : '·'.repeat(64)}
              </HashText>
            </div>
            <div>
              <Caption>u₁·G + u₂·Q, its x coordinate (u₁ = z/s, u₂ = r/s)</Caption>
              <HexDiff
                hex={check?.point ? hex64(check.point.x) : '·'.repeat(64)}
                against={signing ? hex64(signing.signature.r) : undefined}
              />
            </div>
            <div>
              <Caption>Compared with r from the signature</Caption>
              <HexDiff hex={signing ? hex64(signing.signature.r) : '·'.repeat(64)} />
            </div>
          </div>
          <p className="flex min-h-14 items-start gap-2 text-lg font-medium">
            {verified ? (
              <Check className="mt-1 size-5 shrink-0 text-primary" />
            ) : (
              <X className="mt-1 size-5 shrink-0 text-signal" />
            )}
            {verified
              ? 'Valid: this message was signed by the holder of the private key.'
              : 'Invalid: the message or signature was changed, so the two x coordinates differ.'}
          </p>
        </div>
      </WidgetStage>
    </Widget>
  )
}
