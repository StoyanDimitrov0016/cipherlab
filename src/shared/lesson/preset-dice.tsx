import { pickPreset } from './presets'
import { RollButton } from './roll-button'

interface PresetDiceProps {
  readonly presets: readonly string[]
  readonly current: string
  readonly onPick: (text: string) => void
}

/** "Not sure what to type?" Rolls a random example message. */
export function PresetDice({ presets, current, onPick }: PresetDiceProps) {
  return (
    <RollButton
      label="Roll an example message"
      onRoll={() => onPick(pickPreset(presets, current))}
    />
  )
}
