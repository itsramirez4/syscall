import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./HeroVisual.module.css";

/**
 * Original hero composition: circuit traces + pixel nodes + a terminal that
 * lists Syscall's sections. Purely decorative (labelled as one image), the
 * real navigation lives in the CTAs and the header.
 */
export function HeroVisual({ hero }: { hero: Dictionary["home"]["hero"] }) {
  return (
    <div className={styles.visual} role="img" aria-label={hero.terminalLabel}>
      <svg className={styles.circuit} viewBox="0 0 480 420" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="480" height="420" fill="url(#hero-grid)" className={styles.grid} />
        <g className={styles.traces}>
          <path d="M24 72H168V168H264" />
          <path d="M456 96H360V216H264" />
          <path d="M48 360H144V264H264" />
          <path d="M432 336H336V264" />
          <path d="M264 24V168" />
        </g>
        <g className={styles.pulses}>
          <path d="M24 72H168V168H264" />
          <path d="M456 96H360V216H264" style={{ animationDelay: "-1.2s" }} />
          <path d="M48 360H144V264H264" style={{ animationDelay: "-2.4s" }} />
        </g>
        <g className={styles.nodes}>
          <rect x="18" y="66" width="12" height="12" />
          <rect x="450" y="90" width="12" height="12" />
          <rect x="42" y="354" width="12" height="12" />
          <rect x="426" y="330" width="12" height="12" />
          <rect x="258" y="18" width="12" height="12" />
          <rect x="162" y="66" width="12" height="12" className={styles.nodeDim} />
          <rect x="354" y="210" width="12" height="12" className={styles.nodeDim} />
        </g>
        <g className={styles.chip}>
          <rect x="216" y="144" width="96" height="144" rx="6" />
          {Array.from({ length: 5 }, (_, index) => (
            <g key={index}>
              <rect x="206" y={160 + index * 24} width="10" height="6" />
              <rect x="312" y={160 + index * 24} width="10" height="6" />
            </g>
          ))}
        </g>
      </svg>

      <div className={styles.terminal} aria-hidden="true">
        <div className={styles.bar}>
          <span />
          <span />
          <span />
        </div>
        <pre className={styles.screen}>
          <span className={styles.prompt}>$</span> {hero.terminalCommand}
          {"\n"}
          {hero.terminalLines.map((line) => (
            <span key={line.key} className={styles.line}>
              <span className={styles.key}>{`> ${line.key.padEnd(9, " ")}`}</span>
              {line.text}
              {"\n"}
            </span>
          ))}
          <span className={styles.prompt}>$</span> <span className={styles.caret} />
        </pre>
      </div>
    </div>
  );
}
