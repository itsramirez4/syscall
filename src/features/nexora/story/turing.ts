/** Pure Turing machine simulator for the turingMachine block (static and interactive states). */

import type { TuringMachineBlock } from "@/lib/content/schema";

export const BLANK = "_";

export type TuringRule = TuringMachineBlock["rules"][number];

export type Configuration = {
  /** Written cells by position; every other cell is blank. Input starts at 0. */
  tape: Readonly<Record<number, string>>;
  head: number;
  state: string;
  steps: number;
};

export function initialConfiguration(input: string, start: string): Configuration {
  const tape: Record<number, string> = {};
  [...input].forEach((symbol, index) => {
    if (symbol !== BLANK) tape[index] = symbol;
  });
  return { tape, head: 0, state: start, steps: 0 };
}

export function symbolAt(configuration: Configuration, position: number): string {
  return configuration.tape[position] ?? BLANK;
}

/** The rule that applies next, or undefined if the machine has halted. */
export function ruleFor(rules: readonly TuringRule[], configuration: Configuration): TuringRule | undefined {
  const symbol = symbolAt(configuration, configuration.head);
  return rules.find((rule) => rule.state === configuration.state && rule.read === symbol);
}

/** One step; null when no rule applies (the machine halts). */
export function step(rules: readonly TuringRule[], configuration: Configuration): Configuration | null {
  const rule = ruleFor(rules, configuration);
  if (!rule) return null;
  const tape = { ...configuration.tape };
  if (rule.write === BLANK) delete tape[configuration.head];
  else tape[configuration.head] = rule.write;
  const shift = rule.move === "L" ? -1 : rule.move === "R" ? 1 : 0;
  return { tape, head: configuration.head + shift, state: rule.next, steps: configuration.steps + 1 };
}

/** Runs until the machine halts or reaches `maxSteps`. */
export function run(
  rules: readonly TuringRule[],
  input: string,
  start: string,
  maxSteps: number,
): { configuration: Configuration; halted: boolean } {
  let configuration = initialConfiguration(input, start);
  while (configuration.steps < maxSteps) {
    const next = step(rules, configuration);
    if (!next) return { configuration, halted: true };
    configuration = next;
  }
  return { configuration, halted: !ruleFor(rules, configuration) };
}

/** Written part of the tape, from the first to the last non-blank cell ("" if empty). */
export function tapeText(configuration: Configuration): string {
  const positions = Object.keys(configuration.tape).map(Number);
  if (positions.length === 0) return "";
  const from = Math.min(...positions);
  const to = Math.max(...positions);
  return Array.from({ length: to - from + 1 }, (_, index) => symbolAt(configuration, from + index)).join("");
}

/** Positions of a fixed window of cells centred on the head (the tape moves, not the head). */
export function tapeWindow(head: number, size: number): number[] {
  const half = Math.floor(size / 2);
  return Array.from({ length: size }, (_, index) => head - half + index);
}
