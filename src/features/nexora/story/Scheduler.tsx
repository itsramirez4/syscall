"use client";

import { useState } from "react";
import { useHydrated } from "@/components/hooks/useHydrated";
import type { SchedulerBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import styles from "./Scheduler.module.css";
import { schedule, type ProcessState, type SchedulerEvent } from "./scheduling";
import { Choices, interactive, Intro, NoScriptNotice } from "./Interactive";

export type SchedulerLabels = {
  quantum: string;
  quantumOne: string;
  quantumMany: string;
  chart: string;
  process: string;
  tick: string;
  cpu: string;
  idle: string;
  legend: string;
  states: Record<ProcessState, string>;
  events: Record<SchedulerEvent["kind"], string>;
  step: string;
  first: string;
  previous: string;
  next: string;
  all: string;
  summary: string;
  idleSummary: string;
  idleNone: string;
  processSummary: string;
  noScript: string;
};

const glyphs: Record<ProcessState, string> = { user: "▮", kernel: "K", ready: "·", blocked: "~", done: "" };
const legendOrder: ProcessState[] = ["user", "kernel", "ready", "blocked"];

/**
 * Processes taking turns on one CPU. The chart shows what each process does
 * in every tick; the reader picks the length of the turn and steps through the
 * schedule, with a sentence for each tick.
 *
 * Progressive enhancement, as in BitExplorer: the server render and the first
 * client render show the whole chart for the first turn length, with its
 * summary; the buttons appear once React has hydrated.
 */
export function Scheduler({ block, labels }: { block: SchedulerBlock; labels: SchedulerLabels }) {
  const hydrated = useHydrated();
  const [quantum, setQuantum] = useState(block.quanta[0]);
  /** Ticks shown; null shows the whole schedule. */
  const [shownTicks, setShownTicks] = useState<number | null>(null);

  const q = hydrated ? quantum : block.quanta[0];
  const result = schedule(block.processes, q, block.ioTicks);
  const total = result.ticks.length;
  const shown = hydrated && shownTicks !== null ? Math.min(shownTicks, total) : total;
  const stepping = shown < total || (hydrated && shownTicks !== null);
  const names = block.processes.map((process) => process.name);
  const quantumText = (n: number) => (n === 1 ? labels.quantumOne : format(labels.quantumMany, { n }));

  const describe = (event: SchedulerEvent) =>
    event.kind === "idle" ? labels.events.idle : format(labels.events[event.kind], { name: names[event.process] });

  const pick = (value: number) => {
    setQuantum(value);
    setShownTicks(null);
  };

  return (
    <div className={styles.scheduler}>
      <NoScriptNotice hydrated={hydrated} text={labels.noScript} />
      <Intro text={block.intro} />

      {hydrated && block.quanta.length > 1 ? (
        <Choices
          label={labels.quantum}
          items={block.quanta.map((value) => ({
            key: String(value),
            label: quantumText(value),
            pressed: value === q,
            onClick: () => pick(value),
          }))}
        />
      ) : null}

      <div className={styles.panel}>
        <div className={interactive.scroll}>
          <table className={styles.chart}>
            <caption>{block.title ?? labels.chart}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.process}</th>
                {result.ticks.map((_, index) => (
                  <th key={index} scope="col" className={styles.tickHead} data-current={stepping && index === shown - 1}>
                    <span className="visually-hidden">{labels.tick} </span>
                    {index + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.processes.map((process, row) => (
                <tr key={process.name}>
                  <th scope="row">{process.name}</th>
                  {result.ticks.map((tick, index) => {
                    const future = index >= shown;
                    const state = tick.states[row];
                    return (
                      <td
                        key={index}
                        className={styles.cell}
                        data-state={future ? "future" : state}
                        data-current={stepping && index === shown - 1}
                      >
                        {future ? null : (
                          <>
                            <span aria-hidden="true">{glyphs[state]}</span>
                            <span className="visually-hidden">{labels.states[state]}</span>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className={styles.cpuRow}>
                <th scope="row">{labels.cpu}</th>
                {result.ticks.map((tick, index) => {
                  const future = index >= shown;
                  const state = tick.cpu === null ? null : tick.states[tick.cpu];
                  return (
                    <td
                      key={index}
                      className={styles.cell}
                      data-state={future ? "future" : (state ?? "idle")}
                      data-current={stepping && index === shown - 1}
                    >
                      {future ? null : tick.cpu === null ? (
                        <>
                          <span aria-hidden="true">–</span>
                          <span className="visually-hidden">{labels.idle}</span>
                        </>
                      ) : (
                        <>
                          <span aria-hidden="true">{[...names[tick.cpu]][0]}</span>
                          <span className="visually-hidden">
                            {names[tick.cpu]}, {labels.states[state!]}
                          </span>
                        </>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        <ul className={styles.legend} aria-label={labels.legend}>
          {legendOrder.map((state) => (
            <li key={state}>
              <span className={styles.swatch} data-state={state} aria-hidden="true">
                {glyphs[state]}
              </span>
              {labels.states[state]}
            </li>
          ))}
        </ul>

        {hydrated ? (
          <div className={styles.controls}>
            <button type="button" className={interactive.button} onClick={() => setShownTicks(1)} disabled={shown === 1}>
              {labels.first}
            </button>
            <button
              type="button"
              className={interactive.button}
              disabled={shown <= 1}
              onClick={() => setShownTicks(Math.max(1, shown - 1))}
            >
              {labels.previous}
            </button>
            <button
              type="button"
              className={interactive.button}
              data-primary
              disabled={!stepping || shown >= total}
              onClick={() => setShownTicks(shown + 1)}
            >
              {labels.next}
            </button>
            <button type="button" className={interactive.button} disabled={!stepping} onClick={() => setShownTicks(null)}>
              {labels.all}
            </button>
          </div>
        ) : null}

        <div className={styles.narration} aria-live={hydrated ? "polite" : undefined}>
          {stepping ? (
            <>
              <p className={styles.stepTitle}>{format(labels.step, { t: shown, total })}</p>
              <ul className={styles.events}>
                {result.ticks[shown - 1].events.map((event, index) => (
                  <li key={index}>{describe(event)}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>
                {format(labels.summary, { q: quantumText(q), total, sequential: result.sequential })}
              </p>
              <p>{result.idle === 0 ? labels.idleNone : format(labels.idleSummary, { idle: result.idle })}</p>
              <ul className={styles.events}>
                {names.map((name, index) => (
                  <li key={name}>
                    {format(labels.processSummary, {
                      name,
                      first: result.firstRun[index],
                      end: result.finished[index],
                    })}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
