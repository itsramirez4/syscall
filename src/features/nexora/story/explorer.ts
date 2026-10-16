export type Verdict = "yes" | "partial" | "no";

/**
 * Verdict of one machine for one criterion. Only own properties count, so an
 * inherited key (e.g. "constructor") is never mistaken for a verdict.
 */
export function verdictFor(meets: Readonly<Record<string, Verdict>>, criterionId: string): Verdict {
  return Object.hasOwn(meets, criterionId) ? meets[criterionId] : "no";
}

/**
 * A machine meets the definition when every selected criterion is met.
 * Any "partial" criterion lowers the result to "with caveats".
 * With no criteria selected, nothing matches.
 */
export function evaluateMachine(meets: Readonly<Record<string, Verdict>>, selected: readonly string[]): Verdict {
  if (selected.length === 0) return "no";
  const values = selected.map((id) => verdictFor(meets, id));
  if (values.includes("no")) return "no";
  return values.includes("partial") ? "partial" : "yes";
}
