import { describeSchedule } from '../lib/walkthrough-layout'
import { FormulaDetails } from '@/shared/lesson/formula-details'
import { WalkthroughStep } from './walkthrough-step'

interface ScheduleStepProps {
  readonly schedule: readonly number[]
}

export function ScheduleStep({ schedule }: ScheduleStepProps) {
  const words = describeSchedule(schedule)
  return (
    <WalkthroughStep
      number={2}
      title="Stretch 16 words into 64"
      dataLabel="The 64 schedule words of the selected block"
      why={
        <>
          <p>
            The 64-byte block from step 1 is read as sixteen 32-bit words (the white ones). That is
            not much material for 64 rounds of mixing, so the block is <em>expanded</em>: each of
            the next forty-eight <span className="text-signal">derived</span> words is built from
            four earlier ones, using rotations and shifts.
          </p>
          <p>
            The point is spread. After expansion, a single changed input bit has already leaked into
            many words, so it will touch many rounds.
          </p>
        </>
      }
    >
      <ol className="grid grid-cols-4 gap-x-3 gap-y-1 font-mono text-[11px] sm:grid-cols-8">
        {words.map((w) => (
          <li key={w.index} className={w.derived ? 'text-signal/80' : 'text-foreground'}>
            <span className="text-muted-foreground">{String(w.index).padStart(2, '0')} </span>
            {w.hex}
          </li>
        ))}
      </ol>
      <FormulaDetails>
        <p>σ0(x) = ROTR⁷(x) ⊕ ROTR¹⁸(x) ⊕ SHR³(x)</p>
        <p>σ1(x) = ROTR¹⁷(x) ⊕ ROTR¹⁹(x) ⊕ SHR¹⁰(x)</p>
        <p>W[t] = σ1(W[t−2]) + W[t−7] + σ0(W[t−15]) + W[t−16] (for t = 16 … 63)</p>
        <p className="mt-2 font-sans">
          ROTR = rotate the 32 bits right; SHR = shift right, dropping bits; ⊕ = XOR; + wraps at
          2³².
        </p>
      </FormulaDetails>
    </WalkthroughStep>
  )
}
