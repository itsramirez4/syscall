"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import type { BitsBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import styles from "./BitExplorer.module.css";
import { parseBits, placeValues, sumExpression } from "./bits";

export type BitsLabels = {
  legend: string;
  bit: string;
  on: string;
  off: string;
  value: string;
  range: string;
  presets: string;
  noScript: string;
};

const subscribe = () => () => {};

/**
 * A row of bits the reader switches on and off to see the number they make.
 *
 * Progressive enhancement, as in DefinitionExplorer: the server render and the
 * first client render show the initial pattern as plain text, with its place
 * values and sum. The toggle buttons and presets appear once React has
 * hydrated, so without JavaScript nothing looks interactive.
 */
export function BitExplorer({ block, labels }: { block: BitsBlock; labels: BitsLabels }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [bits, setBits] = useState(() => parseBits(block.initial));
  const shown = hydrated ? bits : parseBits(block.initial);
  const places = placeValues(block.width);
  const count = 2 ** block.width;

  const toggle = (index: number) =>
    setBits((current) => current.map((on, position) => (position === index ? !on : on)));

  return (
    <div className={styles.bits}>
      {hydrated ? null : (
        <noscript>
          <p className={styles.noScript}>{labels.noScript}</p>
        </noscript>
      )}
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      <div className={styles.panel} role="group" aria-label={labels.legend}>
        <ol className={styles.row} style={{ "--bits": block.width } as CSSProperties}>
          {shown.map((on, index) => {
            const name = format(labels.bit, { value: places[index] });
            return (
              <li key={index} className={styles.cell} data-on={on}>
                <span className={styles.place} aria-hidden="true">
                  {places[index]}
                </span>
                {hydrated ? (
                  <button
                    type="button"
                    className={styles.bit}
                    aria-pressed={on}
                    aria-label={name}
                    onClick={() => toggle(index)}
                  >
                    {on ? "1" : "0"}
                  </button>
                ) : (
                  <span className={styles.bit}>
                    <span aria-hidden="true">{on ? "1" : "0"}</span>
                    <span className="visually-hidden">
                      {name}: {on ? labels.on : labels.off}
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <p className={styles.result} aria-live={hydrated ? "polite" : undefined}>
          <span className={styles.pattern}>{shown.map((on) => (on ? "1" : "0")).join("")}</span>
          <span className={styles.sum}>{format(labels.value, { sum: sumExpression(shown) })}</span>
        </p>
      </div>

      <p className={styles.range}>{format(labels.range, { width: block.width, count, max: count - 1 })}</p>

      {hydrated && block.presets && block.presets.length > 0 ? (
        <div className={styles.presets} role="group" aria-label={labels.presets}>
          <span className={styles.presetsLabel} aria-hidden="true">
            {labels.presets}
          </span>
          {block.presets.map((preset) => (
            <button key={preset.label} type="button" className={styles.preset} onClick={() => setBits(parseBits(preset.bits))}>
              {preset.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
