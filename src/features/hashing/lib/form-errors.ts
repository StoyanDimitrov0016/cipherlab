interface IssueLike {
  readonly message: string
}

/** Flattens TanStack Form's schema issues (which may contain gaps) into plain messages. */
export function issueMessages(errors: readonly (IssueLike | undefined)[]): string[] {
  return errors.flatMap((issue) => (issue ? [issue.message] : []))
}
