/** Pure helpers for the bits block, shared by its static and interactive states. */

/** "0101" → [false, true, false, true], most significant bit first. */
export function parseBits(pattern: string): boolean[] {
  return [...pattern].map((char) => char === "1");
}

/** Place value of each position, most significant first: width 4 → [8, 4, 2, 1]. */
export function placeValues(width: number): number[] {
  return Array.from({ length: width }, (_, index) => 2 ** (width - 1 - index));
}

/** Place values of the bits that are on, in display order. */
export function activeTerms(bits: readonly boolean[]): number[] {
  const places = placeValues(bits.length);
  return bits.flatMap((on, index) => (on ? [places[index]] : []));
}

export function bitsValue(bits: readonly boolean[]): number {
  return activeTerms(bits).reduce((total, term) => total + term, 0);
}

/** "32 + 8 + 2 = 42"; a single term or zero is shown without the sum. */
export function sumExpression(bits: readonly boolean[]): string {
  const terms = activeTerms(bits);
  const value = bitsValue(bits);
  return terms.length > 1 ? `${terms.join(" + ")} = ${value}` : String(value);
}
