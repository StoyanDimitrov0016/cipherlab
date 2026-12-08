import { useForm } from '@tanstack/react-form'
import { type HexPair, hexPairSchema } from '../lib/hex-input'

interface UseHexCollisionFormOptions {
  readonly defaultValues: HexPair
}

export function useHexCollisionForm({ defaultValues }: UseHexCollisionFormOptions) {
  return useForm({ defaultValues, validators: { onChange: hexPairSchema } })
}
