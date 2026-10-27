"use client";

import { useState, useSyncExternalStore } from "react";
import type { FloatBitsBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import {
  addDecimals,
  decodeHalf,
  EXPONENT_BITS,
  fieldOf,
  formatExact,
  formatInput,
  halfSum,
  packBits,
  parseBits,
  roundingError,
  toHalfBits,
} from "@/lib/math/half";
import styles from "./FloatBits.module.css";

export type FloatLabels = {
  legend: string;
  sign: string;
  exponent: string;
  fraction: string;
  signBit: string;
  exponentBit: string;
  fractionBit: string;
  on: string;
  off: string;
  positive: string;
  negative: string;
  exponentValue: string;
  subnormal: string;
  significand: string;
  stored: string;
  target: string;
  error: string;
  exact: string;
  infinity: string;
  nan: string;
  presets: string;
  sum: string;
  sumEqual: string;
  noScript: string;
  /** Decimal separator of the UI language. */
  decimal: string;
};

const subscribe = () => () => {};

/**
 * The 16 bits of a half-precision number: sign, exponent and fraction. The
 * reader loads a decimal and sees which value is really stored and how far it
 * is from the one intended, or switches bits by hand.
 *
 * Progressive enhancement, as in BitExplorer: the server render and the first
 * client render show the first preset as plain text; buttons appear once React
 * has hydrated.
 */
export function FloatBits({ block, labels }: { block: FloatBitsBlock; labels: FloatLabels }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const first = block.presets[0].value;
  const [state, setState] = useState<{ bits: number; target: string | null }>(() => ({
    bits: toHalfBits(Number(first)),
    target: first,
  }));
  const { bits, target } = hydrated ? state : { bits: toHalfBits(Number(first)), target: first };
  const half = decodeHalf(bits);
  const cells = parseBits(bits);
  const separator = labels.decimal;

  const toggle = (index: number) =>
    setState((current) => {
      const next = parseBits(current.bits).map((on, position) => (position === index ? !on : on));
      return { bits: packBits(next), target: null };
    });

  const bitName = (index: number) => {
    const field = fieldOf(index);
    if (field === "sign") return labels.signBit;
    if (field === "exponent") return format(labels.exponentBit, { n: index });
    return format(labels.fractionBit, { n: index - EXPONENT_BITS });
  };

  const fieldBits = (from: number, to: number) => cells.slice(from, to).map((on) => (on ? "1" : "0")).join("");

  let stored: string;
  let details: string[] = [];
  if (half.kind === "nan") {
    stored = labels.nan;
  } else if (half.kind === "infinity") {
    stored = format(labels.infinity, { sign: half.negative ? "−" : "+" });
  } else {
    stored = formatExact(bits, separator);
    details = [
      `${labels.sign}: ${half.negative ? labels.negative : labels.positive}`,
      half.subnormal
        ? format(labels.subnormal, { bits: fieldBits(1, 1 + EXPONENT_BITS), exponent: half.exponent })
        : format(labels.exponentValue, {
            bits: fieldBits(1, 1 + EXPONENT_BITS),
            stored: half.exponentField,
            exponent: String(half.exponent).replace("-", "−"),
          }),
      format(labels.significand, {
        significand: `${half.subnormal ? "0" : "1"}${separator}${fieldBits(1 + EXPONENT_BITS, cells.length)}`,
      }),
    ];
  }

  const sum = block.sum ? halfSum(block.sum.a, block.sum.b) : null;

  return (
    <div className={styles.float}>
      {hydrated ? null : (
        <noscript>
          <p className={styles.noScript}>{labels.noScript}</p>
        </noscript>
      )}
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      <div className={styles.panel} role="group" aria-label={labels.legend}>
        <div className={styles.fields} aria-hidden="true">
          <span data-field="sign">{labels.sign}</span>
          <span data-field="exponent">{labels.exponent}</span>
          <span data-field="fraction">{labels.fraction}</span>
        </div>
        <ol className={styles.row}>
          {cells.map((on, index) => {
            const name = bitName(index);
            return (
              <li key={index} className={styles.cell} data-field={fieldOf(index)} data-on={on}>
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

        {details.length > 0 ? (
          <ul className={styles.details}>
            {details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}

        <div className={styles.result} aria-live={hydrated ? "polite" : undefined}>
          {target !== null ? <p>{format(labels.target, { value: formatInput(target, separator) })}</p> : null}
          <p className={styles.stored}>{format(labels.stored, { value: stored })}</p>
          {target !== null && half.kind === "finite" ? (
            <p className={styles.error}>
              {roundingError(bits, target, separator) === "0"
                ? labels.exact
                : format(labels.error, { value: roundingError(bits, target, separator) })}
            </p>
          ) : null}
        </div>
      </div>

      {hydrated && block.presets.length > 1 ? (
        <div className={styles.presets} role="group" aria-label={labels.presets}>
          <span className={styles.presetsLabel} aria-hidden="true">
            {labels.presets}
          </span>
          {block.presets.map((preset) => (
            <button
              key={preset.value}
              type="button"
              className={styles.preset}
              aria-pressed={target === preset.value}
              onClick={() => setState({ bits: toHalfBits(Number(preset.value)), target: preset.value })}
            >
              {preset.label ?? formatInput(preset.value, separator)}
            </button>
          ))}
        </div>
      ) : null}

      {block.sum && sum ? (
        <p className={styles.sum}>
          {format(sum.result === sum.expected ? labels.sumEqual : labels.sum, {
            a: formatInput(block.sum.a, separator),
            b: formatInput(block.sum.b, separator),
            c: formatInput(addDecimals(block.sum.a, block.sum.b), separator),
            result: formatExact(sum.result, separator),
            expected: formatExact(sum.expected, separator),
          })}
        </p>
      ) : null}
    </div>
  );
}
