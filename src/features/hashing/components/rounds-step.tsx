import { word } from '@/shared/crypto/bytes'
import type { RoundTrace } from '@/shared/crypto/sha256'
import { describeRegisters } from '../lib/walkthrough-layout'
import { Slider } from '@/shared/ui/slider'
import { FormulaDetails } from '@/shared/lesson/formula-details'
import { WalkthroughStep } from './walkthrough-step'

interface RoundsStepProps {
  readonly round: RoundTrace
  readonly previousRegisters: readonly number[]
  readonly onRoundChange: (round: number) => void
}

export function RoundsStep({ round, previousRegisters, onRoundChange }: RoundsStepProps) {
  const registers = describeRegisters(previousRegisters, round.registers)
  return (
    <WalkthroughStep
      number={3}
      title="Sixty-four rounds of scrambling"
      dataLabel="The eight registers after the chosen round"
      why={
        <>
          <p>
            This is the engine, and it consumes the 64 words from step 2, one per round. Eight
            32-bit registers <strong className="text-foreground">a–h</strong> hold the running
            state, starting from constants taken from the square roots of the first primes. Every
            round folds in one schedule word and one round constant, then shuffles the registers
            along by one place.
          </p>
          <p>
            Only <span className="text-signal">a</span> and <span className="text-signal">e</span>{' '}
            receive brand-new values each round; the others are copies of their neighbour. Drag the
            slider and watch the amber values: the state is fully scrambled within a handful of
            rounds, and the remaining rounds make sure no shortcut survives.
          </p>
        </>
      }
    >
      <label htmlFor="round" className="text-sm text-muted-foreground">
        After round <span className="font-mono text-foreground">{round.t + 1}</span> of 64
      </label>
      <Slider
        id="round"
        className="mt-3"
        min={0}
        max={63}
        step={1}
        value={[round.t]}
        onValueChange={([v]) => onRoundChange(v)}
      />
      <dl className="mt-4 grid grid-cols-2 gap-2 font-mono text-sm sm:grid-cols-4">
        {registers.map((r) => (
          <div key={r.name} className="rounded-md border bg-muted/40 px-3 py-2">
            <dt className="text-[11px] uppercase text-muted-foreground">{r.name}</dt>
            <dd className={r.changed ? 'text-signal' : 'text-foreground/80'}>{r.hex}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-mono text-xs text-muted-foreground">
        W[{round.t}] = {word(round.w)} · K[{round.t}] = {word(round.k)} · temp1 ={' '}
        {word(round.temp1)} · temp2 = {word(round.temp2)}
      </p>
      <FormulaDetails>
        <p>temp1 = h + Σ1(e) + Ch(e,f,g) + K[t] + W[t]</p>
        <p>temp2 = Σ0(a) + Maj(a,b,c)</p>
        <p>new a = temp1 + temp2 · new e = d + temp1 · every other register moves down one slot</p>
        <p className="mt-2 font-sans">
          Ch picks bits from f or g depending on e; Maj takes the majority vote of a, b, c; Σ0 and
          Σ1 are different bundles of three rotations XOR-ed together.
        </p>
      </FormulaDetails>
    </WalkthroughStep>
  )
}
