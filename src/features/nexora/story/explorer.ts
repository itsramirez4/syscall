export type Verdict = "yes" | "partial" | "no";

/**
 * A machine meets the definition when every selected criterion is met.
 * Any "partial" criterion lowers the result to "with caveats".
 * With no criteria selected, nothing matches.
 */
export function evaluateMachine(meets: Readonly<Record<string, Verdict>>, selected: readonly string[]): Verdict {
  if (selected.length === 0) return "no";
  const values = selected.map((id) => meets[id] ?? "no");
  if (values.includes("no")) return "no";
  return values.includes("partial") ? "partial" : "yes";
}
