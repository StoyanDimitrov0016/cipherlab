import { useModulus } from '../hooks/use-modulus'
import { invertibleNumbers, isPrimeN, multiplicationTable } from '@/shared/math/small-modular'
import { LabeledSlider } from '@/shared/lesson/labeled-slider'
import { Widget } from '@/shared/lesson/widget'

export function MultiplicationTable() {
  const { modulus, setModulus } = useModulus({ initial: 11 })
  const table = multiplicationTable(modulus)
  const invertible = invertibleNumbers(modulus)
  const prime = isPrimeN(modulus)
  return (
    <Widget label="Multiplication table modulo n">
      <LabeledSlider
        id="table-modulus"
        label={
          <>
            Multiplication table modulo <span className="font-mono text-foreground">{modulus}</span>{' '}
            ({prime ? 'a prime' : 'not a prime'})
          </>
        }
        min={2}
        max={24}
        value={modulus}
        onChange={setModulus}
      />
      <figure
        className="mt-6 grid gap-px font-mono text-[10px] sm:text-xs"
        style={{ gridTemplateColumns: `repeat(${modulus}, minmax(0, 1fr))` }}
        aria-label={`Multiplication table modulo ${modulus}; cells equal to 1 are highlighted`}
      >
        {table.flatMap((row, r) =>
          row.map((value, c) => (
            <span
              // oxlint-disable-next-line react/no-array-index-key -- cell position is the identity
              key={`${r}-${c}`}
              className={`grid aspect-square place-items-center rounded-[3px] ${
                value === 1 && r !== 0
                  ? 'bg-primary font-semibold text-primary-foreground'
                  : value === 0
                    ? 'bg-bit-off text-muted-foreground/40'
                    : 'bg-muted text-muted-foreground'
              }`}
            >
              {value}
            </span>
          )),
        )}
      </figure>
      <p className="mt-4 text-sm text-muted-foreground">
        <span className="text-primary">Teal</span> cells equal 1: the row and column are{' '}
        <em>inverses</em>. Dim cells equal 0.{' '}
        {prime
          ? `Every number from 1 to ${modulus - 1} has an inverse, so every row contains a 1.`
          : `Only ${invertible.length} of the ${modulus - 1} non-zero numbers have an inverse (${invertible.join(', ')}); the rest have no 1 in their row.`}
      </p>
    </Widget>
  )
}
