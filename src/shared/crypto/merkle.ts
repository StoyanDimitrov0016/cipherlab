import { concatBytes, fromHex, toHex, utf8 } from './bytes'
import { sha256 } from './sha256'

/** Leaves and inner nodes are hashed with different prefixes, so one cannot pose as the other. */
export function hashLeaf(text: string): string {
  return toHex(sha256(concatBytes(Uint8Array.of(0x00), utf8(text))))
}

export function hashPair(left: string, right: string): string {
  return toHex(sha256(concatBytes(Uint8Array.of(0x01), fromHex(left), fromHex(right))))
}

export interface MerkleTree {
  /** levels[0] are the leaf hashes; the last level holds the single root. */
  readonly levels: readonly (readonly string[])[]
  readonly root: string
}

/** Builds the tree. An odd node at any level is paired with itself, as Bitcoin does. */
export function buildMerkle(leaves: readonly string[]): MerkleTree {
  const levels: string[][] = [leaves.map(hashLeaf)]
  while (levels[levels.length - 1].length > 1) {
    const below = levels[levels.length - 1]
    const level: string[] = []
    for (let i = 0; i < below.length; i += 2)
      level.push(hashPair(below[i], below[i + 1] ?? below[i]))
    levels.push(level)
  }
  return { levels, root: levels[levels.length - 1][0] }
}

export interface ProofStep {
  readonly sibling: string
  readonly siblingOnLeft: boolean
}

/** The sibling hashes needed to rebuild the root from one leaf: log₂(n) of them. */
export function merkleProof(tree: MerkleTree, leafIndex: number): ProofStep[] {
  const steps: ProofStep[] = []
  let index = leafIndex
  for (const level of tree.levels.slice(0, -1)) {
    const siblingIndex = index % 2 === 0 ? index + 1 : index - 1
    steps.push({ sibling: level[siblingIndex] ?? level[index], siblingOnLeft: index % 2 === 1 })
    index = Math.floor(index / 2)
  }
  return steps
}

export interface ProofCheck {
  /** The running hash after each step, starting from the leaf. */
  readonly path: readonly string[]
  readonly valid: boolean
}

export function verifyProof(
  leafText: string,
  proof: readonly ProofStep[],
  root: string,
): ProofCheck {
  const path = [hashLeaf(leafText)]
  for (const { sibling, siblingOnLeft } of proof) {
    const current = path[path.length - 1]
    path.push(siblingOnLeft ? hashPair(sibling, current) : hashPair(current, sibling))
  }
  return { path, valid: path[path.length - 1] === root }
}
