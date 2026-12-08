import { useDiffieHellman } from '../hooks/use-diffie-hellman'
import { SMALL_PRIMES } from '@/shared/math/small-modular'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Stat } from '@/shared/lesson/stat'
import { Widget } from '@/shared/lesson/widget'

export function DiffieHellmanDemo() {
  const {
    p,
    primeIndex,
    setPrimeIndex,
    g,
    setG,
    a,
    setA,
    b,
    setB,
    publicA,
    publicB,
    aliceShared,
    bobShared,
    eveTries,
  } = useDiffieHellman()
  return (
    <Widget label="Diffie–Hellman with small numbers">
      <div className="grid gap-6 sm:grid-cols-2">
        <LabeledSlider
          id="dh-p"
          label={
            <>
              Public prime p: <span className="font-mono text-foreground">{p}</span>
            </>
          }
          min={0}
          max={SMALL_PRIMES.length - 1}
          value={primeIndex}
          onChange={setPrimeIndex}
        />
        <LabeledSlider
          id="dh-g"
          label={
            <>
              Public base g: <span className="font-mono text-foreground">{g}</span>
            </>
          }
          min={2}
          max={p - 1}
          value={g}
          onChange={setG}
        />
        <LabeledSlider
          id="dh-a"
          label={
            <>
              Alice's secret a: <span className="font-mono text-primary">{a}</span>
            </>
          }
          min={1}
          max={p - 2}
          value={a}
          onChange={setA}
        />
        <LabeledSlider
          id="dh-b"
          label={
            <>
              Bob's secret b: <span className="font-mono text-primary">{b}</span>
            </>
          }
          min={1}
          max={p - 2}
          value={b}
          onChange={setB}
        />
      </div>
      <div className="mt-6 grid gap-6 border-t pt-6 md:grid-cols-2">
        <div className="grid gap-2 font-mono text-sm">
          <p className="text-muted-foreground">Sent in the open:</p>
          <p>
            Alice → Bob: A = {g}^{a} mod {p} = <span className="text-foreground">{publicA}</span>
          </p>
          <p>
            Bob → Alice: B = {g}^{b} mod {p} = <span className="text-foreground">{publicB}</span>
          </p>
        </div>
        <div className="grid gap-2 font-mono text-sm">
          <p className="text-muted-foreground">Computed in private:</p>
          <p>
            Alice: B^a = {publicB}^{a} mod {p} = <span className="text-primary">{aliceShared}</span>
          </p>
          <p>
            Bob: A^b = {publicA}^{b} mod {p} = <span className="text-primary">{bobShared}</span>
          </p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-3">
        <Stat
          label="Same shared secret?"
          value={aliceShared === bobShared ? 'Yes' : 'No'}
          tone={aliceShared === bobShared ? 'primary' : 'signal'}
        />
        <Stat label="Eve sees" value={`${p}, ${g}, ${publicA}, ${publicB}`} />
        <Stat label="Eve's guesses to find a" value={eveTries === null ? '–' : String(eveTries)} />
      </div>
    </Widget>
  )
}
