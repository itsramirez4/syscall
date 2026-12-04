"use client";

import { useState } from "react";
import styles from "./NetworkToolkit.module.css";

/** Read-only embed code with a copy button. */
export function EmbedCode({ code, label, copyLabel, copiedLabel }: { code: string; label: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={styles.field}>
      <label htmlFor="embed-code" className={styles.label}>
        {label}
      </label>
      <textarea
        id="embed-code"
        className={`${styles.input} ${styles.textarea} ${styles.embedCode}`}
        value={code}
        readOnly
        rows={5}
        spellCheck={false}
        onFocus={(event) => event.currentTarget.select()}
      />
      <div>
        <button
          type="button"
          className={styles.printButton}
          onClick={() => {
            void navigator.clipboard?.writeText(code).then(() => setCopied(true), () => {});
          }}
        >
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
    </div>
  );
}
