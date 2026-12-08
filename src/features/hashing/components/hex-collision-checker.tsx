import { Pencil, RotateCcw } from 'lucide-react'
import { useHexCollisionForm } from '../hooks/use-hex-collision-form'
import { analyseHexPair, withByteFlipped } from '../lib/hex-input'
import { MD5_WANG_2004 } from '../lib/known-collisions'
import { issueMessages } from '../lib/form-errors'
import { Button } from '@/shared/ui/button'
import { CollisionVerdict } from './collision-verdict'
import { HexField } from './hex-field'
import { Widget } from '@/shared/lesson/widget'

/** Which byte "Change one byte" touches. Anywhere works; this one is mid-message. */
const TWEAKED_BYTE = 64

export function HexCollisionChecker() {
  const form = useHexCollisionForm({
    defaultValues: { a: MD5_WANG_2004.a, b: MD5_WANG_2004.b },
  })

  return (
    <Widget label="Verify a documented MD5 collision yourself">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() =>
            form.setFieldValue('b', (b) => (b === '' ? b : withByteFlipped(b, TWEAKED_BYTE)))
          }
        >
          <Pencil />
          Change one byte of B
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => form.reset({ a: MD5_WANG_2004.a, b: MD5_WANG_2004.b })}
        >
          <RotateCcw />
          Restore the 2004 pair
        </Button>
      </div>

      <form className="mt-5 grid gap-5 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <form.Field name="a">
          {(field) => (
            <HexField
              id="hex-a"
              label="Input A (hex)"
              value={field.state.value}
              errors={issueMessages(field.state.meta.errors)}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>
        <form.Field name="b">
          {(field) => (
            <HexField
              id="hex-b"
              label="Input B (hex)"
              value={field.state.value}
              errors={issueMessages(field.state.meta.errors)}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>
      </form>

      <div className="mt-6">
        <form.Subscribe selector={(state) => ({ values: state.values, valid: state.isValid })}>
          {({ values, valid }) => (
            <CollisionVerdict
              analysis={valid && values.a !== '' && values.b !== '' ? analyseHexPair(values) : null}
            />
          )}
        </form.Subscribe>
      </div>
    </Widget>
  )
}
