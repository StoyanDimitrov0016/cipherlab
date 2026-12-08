import { ChapterLayout } from '@/shared/layout/chapter-layout'
import { Callout } from '@/shared/lesson/callout'
import { Lesson } from '@/shared/lesson/lesson'
import { Section } from '@/shared/lesson/section'
import { Subheading } from '@/shared/lesson/subheading'
import { CoinSelection } from './components/coin-selection'
import { TransactionLab } from './components/transaction-lab'

export function TransactionsPage() {
  return (
    <ChapterLayout chapter="/transactions">
      <Lesson>
        <p>
          A Bitcoin transaction is a signed instruction: "spend these coins, and create those new
          ones". There are no accounts and no balances stored anywhere. There are only coins, and a
          wallet's balance is the sum of the coins its keys can unlock.
        </p>
        <p>
          The signatures below are real ECDSA over secp256k1, using the code from the signatures
          chapter. The transaction format is simplified to plain text so you can read it; real
          transactions are binary and carry a few more fields.
        </p>
      </Lesson>

      <Section id="utxo" kicker="The coin model" title="Coins are spent whole">
        <Subheading>Inputs, outputs and change</Subheading>
        <Lesson>
          <p>
            Each coin is an <strong>unspent transaction output</strong>, or UTXO: an amount locked
            to someone's key. A coin cannot be split. To pay 35 with a coin worth 50, you spend the
            whole 50 and create two new coins: 35 for the recipient and the remainder back to
            yourself as <strong>change</strong>. Whatever is left over beyond that is the{' '}
            <strong>fee</strong>, claimed by the miner who includes your transaction.
          </p>
        </Lesson>
        <Callout kind="note" title="Why not just keep a balance?">
          A list of coins can be checked independently, one coin at a time, with no shared account
          state. Each coin is either unspent or spent, which makes double-spending easy to define.
        </Callout>
        <CoinSelection />
      </Section>

      <Section
        id="validate"
        kicker="What a node checks"
        title="Three questions, and a signature over everything"
      >
        <Subheading>Try to cheat</Subheading>
        <Lesson>
          <p>
            Every node that receives a transaction asks the same three questions. Do the inputs
            exist and are they still unspent? Does the signature verify against the key that owns
            them? Do the outputs add up to no more than the inputs? A transaction that fails any one
            is discarded.
          </p>
          <p>
            The signature is what makes the second check strong. It covers the whole transaction,
            including every amount and recipient, so changing a single digit afterwards breaks it
            (the avalanche effect again, now protecting money). Pick an attack below and see which
            check catches it.
          </p>
        </Lesson>
        <Callout kind="takeaway" title="No trust required">
          Nothing here asked who sent the transaction or relied on any authority. Anyone can run
          these three checks with public data. That is what lets thousands of strangers agree on who
          owns what.
        </Callout>
        <TransactionLab />
      </Section>
    </ChapterLayout>
  )
}
