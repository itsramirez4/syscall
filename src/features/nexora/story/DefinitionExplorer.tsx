"use client";

import { useId, useState } from "react";
import type { DefinitionExplorerBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import styles from "./DefinitionExplorer.module.css";
import { evaluateMachine, type Verdict } from "./explorer";

export type ExplorerLabels = {
  criteriaLegend: string;
  yes: string;
  no: string;
  partial: string;
  matches: string;
  noneSelected: string;
  tableCaption: string;
  machine: string;
};

const verdictIcons: Record<Verdict, string> = { yes: "●", partial: "◐", no: "○" };

/**
 * Interactive "choose your definition" comparison. Built on native checkboxes
 * (keyboard and screen-reader friendly). The full table below is the static
 * alternative and is server-rendered, so it works without JavaScript.
 */
export function DefinitionExplorer({ block, labels }: { block: DefinitionExplorerBlock; labels: ExplorerLabels }) {
  const [selected, setSelected] = useState<string[]>(() => block.criteria.map((criterion) => criterion.id));
  const baseId = useId();
  const verdictLabel: Record<Verdict, string> = { yes: labels.yes, partial: labels.partial, no: labels.no };

  const results = block.machines.map((machine) => ({
    machine,
    verdict: evaluateMachine(machine.meets, selected),
  }));
  const fullMatches = results.filter((result) => result.verdict === "yes").length;

  const toggle = (id: string) =>
    setSelected((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));

  return (
    <div className={styles.explorer}>
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      <fieldset className={styles.criteria}>
        <legend className={styles.legend}>{labels.criteriaLegend}</legend>
        {block.criteria.map((criterion) => {
          const inputId = `${baseId}-${criterion.id}`;
          return (
            <div key={criterion.id} className={styles.criterion}>
              <input
                id={inputId}
                type="checkbox"
                checked={selected.includes(criterion.id)}
                onChange={() => toggle(criterion.id)}
                aria-describedby={`${inputId}-desc`}
              />
              <label htmlFor={inputId}>
                <span className={styles.criterionLabel}>{criterion.label}</span>
                <span id={`${inputId}-desc`} className={styles.criterionText}>
                  {criterion.description}
                </span>
              </label>
            </div>
          );
        })}
      </fieldset>

      <p className={styles.summary} aria-live="polite">
        {selected.length === 0
          ? labels.noneSelected
          : format(labels.matches, { n: fullMatches, total: block.machines.length })}
      </p>

      <ul className={styles.machines}>
        {results.map(({ machine, verdict }) => (
          <li key={machine.id} className={styles.machine} data-verdict={verdict}>
            <div className={styles.machineHead}>
              <span className={styles.machineName}>{machine.name}</span>
              <span className={styles.verdict}>
                <span aria-hidden="true">{verdictIcons[verdict]} </span>
                {verdictLabel[verdict]}
              </span>
            </div>
            <p className={styles.machineMeta}>
              {machine.date} · {machine.place}
            </p>
            <p className={styles.machineNote}>{machine.note}</p>
          </li>
        ))}
      </ul>

      <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={labels.tableCaption}>
        <table className={styles.table}>
          <caption>{labels.tableCaption}</caption>
          <thead>
            <tr>
              <th scope="col">{labels.machine}</th>
              {block.criteria.map((criterion) => (
                <th key={criterion.id} scope="col">
                  {criterion.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.machines.map((machine) => (
              <tr key={machine.id}>
                <th scope="row">
                  {machine.name} <span className={styles.tableDate}>({machine.date})</span>
                </th>
                {block.criteria.map((criterion) => {
                  const value: Verdict = machine.meets[criterion.id] ?? "no";
                  return (
                    <td key={criterion.id} data-verdict={value}>
                      <span aria-hidden="true">{verdictIcons[value]} </span>
                      {verdictLabel[value]}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
