"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import type { HuffmanBlock } from "@/lib/content/schema";
import { format } from "@/lib/i18n/format";
import { characters, formatBits, huffmanCode, MAX_MESSAGE } from "@/lib/math/huffman";
import styles from "./Huffman.module.css";

export type HuffmanLabels = {
  input: string;
  message: string;
  presets: string;
  summary: string;
  sizes: string;
  plain: string;
  fixed: string;
  huffman: string;
  entropy: string;
  bits: string;
  perChar: string;
  encoded: string;
  tableCaption: string;
  symbol: string;
  count: string;
  code: string;
  total: string;
  space: string;
  empty: string;
  noScript: string;
  /** Decimal separator of the UI language. */
  decimal: string;
};

const subscribe = () => () => {};
const SPACE = "␣";

/**
 * Huffman coding of a short message: each symbol's frequency and code, the
 * encoded message, and its size with plain 8-bit characters, with a
 * fixed-length code, with Huffman and at Shannon's limit.
 *
 * Progressive enhancement, as in BitExplorer: the server render and the first
 * client render show the first preset as plain text; the text field and the
 * presets appear once React has hydrated.
 */
export function Huffman({ block, labels }: { block: HuffmanBlock; labels: HuffmanLabels }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const first = block.presets[0].text;
  const [message, setMessage] = useState(first);
  const shown = hydrated ? message : first;
  const result = huffmanCode(shown);
  const decimal = labels.decimal;
  const empty = result.length === 0;

  const symbolView = (symbol: string) =>
    symbol === " " ? (
      <>
        <span aria-hidden="true">{SPACE}</span>
        <span className="visually-hidden">{labels.space}</span>
      </>
    ) : (
      symbol
    );

  const sizes = [
    { id: "plain", label: labels.plain, bits: result.plainBits },
    { id: "fixed", label: format(labels.fixed, { width: result.fixedWidth }), bits: result.fixedBits },
    { id: "huffman", label: labels.huffman, bits: result.huffmanBits },
    { id: "entropy", label: labels.entropy, bits: result.entropy * result.length },
  ];

  return (
    <div className={styles.huffman}>
      {hydrated ? null : (
        <noscript>
          <p className={styles.noScript}>{labels.noScript}</p>
        </noscript>
      )}
      {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}

      <div className={styles.panel}>
        {hydrated ? (
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{labels.input}</span>
            <input
              type="text"
              className={styles.input}
              value={message}
              maxLength={MAX_MESSAGE}
              spellCheck={false}
              autoComplete="off"
              onChange={(event) => setMessage(characters(event.target.value.replace(/\p{Cc}/gu, "")).slice(0, MAX_MESSAGE).join(""))}
            />
          </label>
        ) : (
          <p className={styles.field}>
            <span className={styles.fieldLabel}>{labels.message}</span>
            <span className={styles.static}>{first}</span>
          </p>
        )}

        {empty ? (
          <p className={styles.summary}>{labels.empty}</p>
        ) : (
          <>
            <p className={styles.summary}>
              {format(labels.summary, { n: result.length, k: result.symbols.length })}
            </p>

            <ul className={styles.sizes} aria-label={labels.sizes}>
              {sizes.map((size) => (
                <li
                  key={size.id}
                  className={styles.size}
                  data-size={size.id}
                  style={{ "--share": size.bits / result.plainBits } as CSSProperties}
                >
                  <span className={styles.sizeLabel}>{size.label}</span>
                  <span className={styles.sizeValue}>
                    {format(labels.bits, { bits: formatBits(size.bits, decimal) })}
                    <span className={styles.perChar}>
                      {" · "}
                      {format(labels.perChar, { value: formatBits(size.bits / result.length, decimal) })}
                    </span>
                  </span>
                  <span className={styles.bar} aria-hidden="true" />
                </li>
              ))}
            </ul>

            <div className={styles.encodedWrap}>
              <p className={styles.fieldLabel}>{labels.encoded}</p>
              <p className={styles.encoded}>
                {result.encoded.map((code, index) => (
                  <span key={index} data-odd={index % 2 === 1}>
                    {code}{" "}
                  </span>
                ))}
              </p>
            </div>
          </>
        )}
      </div>

      {hydrated && block.presets.length > 1 ? (
        <div className={styles.presets} role="group" aria-label={labels.presets}>
          <span className={styles.presetsLabel} aria-hidden="true">
            {labels.presets}
          </span>
          {block.presets.map((preset) => (
            <button
              key={preset.text}
              type="button"
              className={styles.preset}
              aria-pressed={message === preset.text}
              onClick={() => setMessage(preset.text)}
            >
              {preset.label ?? preset.text}
            </button>
          ))}
        </div>
      ) : null}

      {empty ? null : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>{block.title ?? labels.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.symbol}</th>
                <th scope="col">{labels.count}</th>
                <th scope="col">{labels.code}</th>
                <th scope="col">{labels.total}</th>
              </tr>
            </thead>
            <tbody>
              {result.symbols.map(({ symbol, count, code }) => (
                <tr key={symbol}>
                  <td className={styles.symbol}>{symbolView(symbol)}</td>
                  <td>{count}</td>
                  <td className={styles.code}>{code}</td>
                  <td>{count * code.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
