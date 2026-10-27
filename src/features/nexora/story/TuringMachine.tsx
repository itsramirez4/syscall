"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { TuringMachineBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import styles from "./TuringMachine.module.css";
import { BLANK, initialConfiguration, ruleFor, run, step, symbolAt, tapeText, tapeWindow } from "./turing";

export type TuringLabels = {
  rules: string;
  state: string;
  read: string;
  write: string;
  move: string;
  next: string;
  moves: { L: string; R: string; N: string };
  tape: string;
  blank: string;
  head: string;
  status: string;
  halted: string;
  limit: string;
  input: string;
  stepOnce: string;
  run: string;
  pause: string;
  reset: string;
  summaryHalted: string;
  summaryLimit: string;
  noScript: string;
};

const subscribe = () => () => {};
const arrows = { L: "←", R: "→", N: "·" } as const;
/** Odd, so the head sits in the middle cell; small enough for a phone. */
const WINDOW = 11;
const TICK_MS = 350;

/**
 * A Turing machine the reader runs step by step, or lets run until it halts
 * or reaches the block's step limit.
 *
 * Progressive enhancement, as in BitExplorer: the server render and the first
 * client render show the rule table, the initial tape and a sentence with the
 * outcome for the first input. The controls appear once React has hydrated.
 */
export function TuringMachine({ block, labels }: { block: TuringMachineBlock; labels: TuringLabels }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [inputIndex, setInputIndex] = useState(0);
  const [configuration, setConfiguration] = useState(() => initialConfiguration(block.inputs[0].tape, block.start));
  const [running, setRunning] = useState(false);

  const shown = hydrated ? configuration : initialConfiguration(block.inputs[0].tape, block.start);
  const active = ruleFor(block.rules, shown);
  const halted = !active;
  const atLimit = !halted && shown.steps >= block.maxSteps;
  const stopped = halted || atLimit;
  // Derived from the configuration, so the timer stops as soon as the machine does.
  const isRunning = running && !stopped;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setConfiguration((current) => {
        if (current.steps >= block.maxSteps) return current;
        return step(block.rules, current) ?? current;
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [isRunning, block.rules, block.maxSteps]);

  const load = (index: number) => {
    setRunning(false);
    setInputIndex(index);
    setConfiguration(initialConfiguration(block.inputs[index].tape, block.start));
  };

  const symbolLabel = (symbol: string) => (symbol === BLANK ? `${BLANK} (${labels.blank})` : symbol);
  const statusText = halted
    ? format(labels.halted, { steps: shown.steps, state: shown.state, symbol: symbolAt(shown, shown.head) })
    : atLimit
      ? format(labels.limit, { steps: shown.steps })
      : format(labels.status, { steps: shown.steps, state: shown.state });

  const first = block.inputs[0];
  const outcome = run(block.rules, first.tape, block.start, block.maxSteps);
  const summary = outcome.halted
    ? format(labels.summaryHalted, {
        input: first.tape,
        steps: outcome.configuration.steps,
        tape: tapeText(outcome.configuration) || BLANK,
      })
    : format(labels.summaryLimit, { input: first.tape, max: block.maxSteps });

  return (
    <div className={styles.machine}>
      {hydrated ? null : (
        <noscript>
          <p className={styles.noScript}>{labels.noScript}</p>
        </noscript>
      )}
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      <div className={styles.panel}>
        <p className={styles.tapeLabel}>{labels.tape}</p>
        <ol className={styles.tape} aria-label={labels.tape} style={{ "--cells": WINDOW } as CSSProperties}>
          {tapeWindow(shown.head, WINDOW).map((position) => {
            const symbol = symbolAt(shown, position);
            const isHead = position === shown.head;
            return (
              <li
                key={position}
                className={styles.cell}
                data-blank={symbol === BLANK}
                data-head={isHead}
                aria-current={isHead ? "true" : undefined}
              >
                <span aria-hidden="true">{symbol}</span>
                <span className="visually-hidden">
                  {isHead ? `${labels.head}: ` : null}
                  {symbol === BLANK ? labels.blank : symbol}
                </span>
              </li>
            );
          })}
        </ol>
        <p className={styles.headMark} aria-hidden="true">
          ▲ {shown.state}
        </p>

        <p className={styles.status} data-stopped={stopped} aria-live={hydrated && !isRunning ? "polite" : undefined}>
          {hydrated ? statusText : summary}
        </p>

        {hydrated ? (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.button}
              disabled={stopped || isRunning}
              onClick={() => setConfiguration((current) => step(block.rules, current) ?? current)}
            >
              {labels.stepOnce}
            </button>
            <button
              type="button"
              className={styles.button}
              data-primary
              disabled={stopped}
              onClick={() => setRunning(!isRunning)}
            >
              {isRunning ? labels.pause : labels.run}
            </button>
            <button type="button" className={styles.button} onClick={() => load(inputIndex)}>
              {labels.reset}
            </button>
          </div>
        ) : null}
      </div>

      {hydrated && block.inputs.length > 1 ? (
        <div className={styles.inputs} role="group" aria-label={labels.input}>
          <span className={styles.inputsLabel} aria-hidden="true">
            {labels.input}
          </span>
          {block.inputs.map((input, index) => (
            <button
              key={`${index}-${input.tape}`}
              type="button"
              className={styles.input}
              aria-pressed={index === inputIndex}
              onClick={() => load(index)}
            >
              {input.label ?? input.tape}
            </button>
          ))}
        </div>
      ) : null}

      <div className={styles.rulesWrap}>
      <table className={styles.rules}>
        <caption>{block.title ?? labels.rules}</caption>
        <thead>
          <tr>
            <th scope="col">{labels.state}</th>
            <th scope="col">{labels.read}</th>
            <th scope="col">{labels.write}</th>
            <th scope="col">{labels.move}</th>
            <th scope="col">{labels.next}</th>
          </tr>
        </thead>
        <tbody>
          {block.rules.map((rule) => (
            <tr key={`${rule.state}/${rule.read}`} data-active={hydrated && rule === active}>
              <td>{rule.state}</td>
              <td>{symbolLabel(rule.read)}</td>
              <td>{symbolLabel(rule.write)}</td>
              <td>
                <span aria-hidden="true">{arrows[rule.move]} </span>
                {labels.moves[rule.move]}
              </td>
              <td>{rule.next}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
