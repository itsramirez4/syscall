"use client";

import { useId, useState, useSyncExternalStore } from "react";
import type { DefinitionExplorerBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import styles from "./DefinitionExplorer.module.css";
import { evaluateMachine, verdictFor, type Verdict } from "./explorer";

export type ExplorerLabels = {
  criteriaLegend: string;
  yes: string;
  no: string;
  partial: string;
  matches: string;
  staticSummary: string;
  noScript: string;
  noneSelected: string;
  tableCaption: string;
  machine: string;
};

const verdictIcons: Record<Verdict, string> = { yes: "●", partial: "◐", no: "○" };

const subscribe = () => () => {};

/**
 * Interactive "choose your definition" comparison built on native checkboxes.
 *
 * Progressive enhancement (same pattern as FilteredList): the server render
 * and the first client render show no controls, only the criteria, the result
 * with every criterion required, and the full table. The checkboxes appear
 * once React has hydrated, so without JavaScript there are never controls
 * that look interactive but do nothing. Both states use evaluateMachine, so
 * there is a single source of truth for the verdicts.
 */
export function DefinitionExplorer({ block, labels }: { block: DefinitionExplorerBlock; labels: ExplorerLabels }) {
  const allCriteria = block.criteria.map((criterion) => criterion.id);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [selected, setSelected] = useState<string[]>(allCriteria);
  const active = hydrated ? selected : allCriteria;
  const baseId = useId();
  const verdictLabel: Record<Verdict, string> = { yes: labels.yes, partial: labels.partial, no: labels.no };

  const results = block.machines.map((machine) => ({
    machine,
    verdict: evaluateMachine(machine.meets, active),
  }));
  const fullMatches = results.filter((result) => result.verdict === "yes").length;

  const toggle = (id: string) =>
    setSelected((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));

  return (
    <div className={styles.explorer}>
      {/* First, so that without JavaScript the notice precedes the intro, which
          invites the reader to toggle criteria that are not available. */}
      {hydrated ? null : (
        <noscript>
          <p className={styles.noScript}>{labels.noScript}</p>
        </noscript>
      )}
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      {hydrated ? (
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
      ) : (
        // Same box and grid as the fieldset, without controls. The empty slot keeps
        // the text aligned so the checkboxes appear without shifting the layout.
        <div className={styles.criteria} role="group" aria-labelledby={`${baseId}-legend`}>
          <p id={`${baseId}-legend`} className={styles.legend}>
            {labels.criteriaLegend}
          </p>
          <ul className={styles.criteriaList}>
            {block.criteria.map((criterion) => (
              <li key={criterion.id} className={styles.criterion}>
                <span className={styles.slot} aria-hidden="true" />
                <span className={styles.criterionBody}>
                  <span className={styles.criterionLabel}>{criterion.label}</span>
                  <span className={styles.criterionText}>{criterion.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {hydrated ? (
        <p className={styles.summary} aria-live="polite">
          {selected.length === 0
            ? labels.noneSelected
            : format(labels.matches, { n: fullMatches, total: block.machines.length })}
        </p>
      ) : (
        <p className={styles.summary}>
          {format(labels.staticSummary, {
            criteria: allCriteria.length,
            n: fullMatches,
            total: block.machines.length,
          })}
        </p>
      )}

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
                  const value = verdictFor(machine.meets, criterion.id);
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
