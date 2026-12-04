"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useHydrated } from "@/components/hooks/useHydrated";
import { interactive } from "@/features/nexora/story/Interactive";
import { exerciseKinds, levels } from "@/features/tools/subnetting/exercises";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { redItems, type summarize, type summarizeRed } from "@/lib/stats/events";
import styles from "./StatsDashboard.module.css";

type Copy = Dictionary["tools"]["statsPanel"];
type Summary = ReturnType<typeof summarize>;
type RedSummary = ReturnType<typeof summarizeRed>;
type StatsResponse = {
  red?: { monthCounts: RedSummary; allTime: RedSummary };
  month: string;
  monthCounts: Summary;
  allTime: Summary;
  history: Array<{ month: string; answered: number; correct: number; examsFinished: number }>;
};
type Status = { state: "idle" } | { state: "loading" } | { state: "error"; message: string } | { state: "ready"; data: StatsResponse };

/**
 * Private statistics panel for Syscall Tools. The read token lives only in this
 * component's state (never stored); it can arrive in the URL fragment
 * (#token=…), which browsers do not send to the server, and is then removed
 * from the address bar.
 */
/** "diciembre de 2026" → "Diciembre de 2026" (only the first letter). */
function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}

/** A token passed as #token=… (read once, in the browser). */
function tokenFromHash(): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.hash.slice(1)).get("token") ?? "";
}

export function StatsDashboard({ copy, subnetting, locale }: { copy: Copy; subnetting: Dictionary["tools"]["subnetting"]; locale: string }) {
  const hydrated = useHydrated();
  const [linked] = useState(tokenFromHash);
  const [token, setToken] = useState(linked);
  const [month, setMonth] = useState<string | null>(null);
  const [current, setStatus] = useState<Status>(linked ? { state: "loading" } : { state: "idle" });
  // Until hydration, render exactly what the server rendered (it cannot see the fragment).
  const status: Status = hydrated ? current : { state: "idle" };
  const [copied, setCopied] = useState(false);
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });

  const [busy, setBusy] = useState(false);

  /** First load shows "Loading…"; later ones (month, refresh) keep the panel on screen. */
  function load(withToken: string, forMonth: string | null) {
    if (current.state === "ready") setBusy(true);
    else setStatus({ state: "loading" });
    setCopied(false);
    void request(withToken, forMonth);
  }

  async function request(withToken: string, forMonth: string | null) {
    try {
      const query = forMonth ? `?month=${encodeURIComponent(forMonth)}` : "";
      const response = await fetch(`/api/stats${query}`, {
        headers: { Authorization: `Bearer ${withToken}` },
        cache: "no-store",
        credentials: "omit",
      });
      if (response.status === 401) return setStatus({ state: "error", message: copy.errors.unauthorized });
      if (response.status === 404) return setStatus({ state: "error", message: copy.errors.notConfigured });
      if (!response.ok) return setStatus({ state: "error", message: copy.errors.failed });
      const data = (await response.json()) as StatsResponse;
      setMonth(data.month);
      setStatus({ state: "ready", data });
    } catch {
      setStatus({ state: "error", message: copy.errors.failed });
    } finally {
      setBusy(false);
    }
  }

  // A token in the fragment (#token=…) opens the panel directly; it is then removed from the address bar.
  useEffect(() => {
    if (!linked) return;
    window.history.replaceState(window.history.state, "", window.location.pathname);
    void request(linked, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once, on arrival
  }, [linked]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (token.trim()) load(token.trim(), null);
  }

  if (status.state !== "ready") {
    return (
      <form className={styles.login} onSubmit={submit}>
        <label htmlFor="stats-token" className={styles.label}>
          {copy.tokenLabel}
        </label>
        <input
          id="stats-token"
          type="password"
          className={styles.input}
          value={hydrated ? token : ""}
          onChange={(event) => setToken(event.target.value)}
          autoComplete="current-password"
          spellCheck={false}
        />
        <p className={styles.hint}>{copy.tokenHint}</p>
        <div>
          <button type="submit" className={interactive.button} data-primary="" disabled={status.state === "loading"}>
            {status.state === "loading" ? copy.loading : copy.show}
          </button>
        </div>
        <p className={styles.error} role="alert">
          {status.state === "error" ? status.message : ""}
        </p>
      </form>
    );
  }

  const { data } = status;
  const m = data.monthCounts;
  const accuracy = m.practice.answered > 0 ? m.practice.correct / m.practice.answered : null;
  const monthName = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${data.month}-01T00:00:00Z`));
  const daysInMonth = new Date(Date.UTC(Number(data.month.slice(0, 4)), Number(data.month.slice(5, 7)), 0)).getUTCDate();
  const summary = format(copy.sponsorText, {
    month: monthName,
    answered: number.format(m.practice.answered),
    accuracy: accuracy === null ? "—" : percent.format(accuracy),
    exams: number.format(m.exams.finished),
    totalAnswered: number.format(data.allTime.practice.answered),
    redUses: number.format(data.red?.monthCounts.total ?? 0),
  });

  return (
    <div className={styles.panel} aria-busy={busy}>
      <div className={styles.toolbar}>
        <label className={styles.monthPicker}>
          <span>{copy.monthLabel}</span>
          <select
            className={styles.select}
            value={month ?? data.month}
            onChange={(event) => {
              setMonth(event.target.value);
              load(token, event.target.value);
            }}
          >
            {[...data.history].reverse().map((entry) => (
              <option key={entry.month} value={entry.month}>
                {capitalize(new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${entry.month}-01T00:00:00Z`)))}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className={interactive.button} onClick={() => load(token, month)} disabled={busy}>
          {busy ? copy.loading : copy.reload}
        </button>
        <button
          type="button"
          className={interactive.button}
          onClick={() => {
            setToken("");
            setStatus({ state: "idle" });
          }}
        >
          {copy.logout}
        </button>
      </div>

      <section aria-label={monthName} className={styles.tiles}>
        <Tile label={copy.tiles.answered} value={number.format(m.practice.answered)} note={format(copy.tiles.revealed, { n: number.format(m.practice.revealed) })} />
        <Tile label={copy.tiles.accuracy} value={accuracy === null ? "—" : percent.format(accuracy)} />
        <Tile
          label={copy.tiles.exams}
          value={number.format(m.exams.finished)}
          note={format(copy.tiles.completion, { done: number.format(m.exams.finished), started: number.format(m.exams.started) })}
        />
        <Tile
          label={copy.tiles.average}
          value={m.exams.averageScore === null ? "—" : `${number.format(m.exams.averageScore)}/10`}
          note={m.exams.averageScore === null ? copy.tiles.noExams : undefined}
        />
      </section>
      <p className={styles.allTime}>
        <strong>{copy.allTimeTitle}:</strong>{" "}
        {format(copy.allTimeLine, { answered: number.format(data.allTime.practice.answered), exams: number.format(data.allTime.exams.finished) })}
      </p>

      <ChartCard title={copy.charts.days} >
        <Columns
          label={copy.charts.days}
          copy={copy}
          items={Array.from({ length: daysInMonth }, (_, i) => {
            const day = String(i + 1).padStart(2, "0");
            const value = m.days[day] ?? 0;
            return { key: day, label: String(i + 1), title: format(copy.charts.dayLabel, { day: i + 1 }), value, text: number.format(value) };
          })}
          tickEvery={5}
        />
      </ChartCard>

      <div className={styles.grid}>
        <ChartCard title={copy.charts.byKind} >
          <Bars
            items={exerciseKinds.map((kind) => {
              const { answered, correct } = m.practice.byKind[kind];
              return {
                key: kind,
                label: subnetting.kinds[kind],
                value: answered,
                text: number.format(answered),
                detail: answered > 0 ? format(copy.charts.kindDetail, { correct: number.format(correct), answered: number.format(answered), rate: percent.format(correct / answered) }) : "",
              };
            })}
            copy={copy}
          />
        </ChartCard>
        <ChartCard title={copy.charts.byLevel} >
          <Bars
            items={levels.map((level) => ({
              key: level,
              label: subnetting.levels[level],
              value: m.practice.byLevel[level],
              text: number.format(m.practice.byLevel[level]),
            }))}
            copy={copy}
          />
        </ChartCard>
        <ChartCard title={copy.charts.scores} >
          <Columns
            label={copy.charts.scores}
            copy={copy}
            items={Object.entries(m.exams.scores).map(([score, value]) => ({
              key: score,
              label: score,
              title: format(copy.charts.scoreLabel, { score }),
              value,
              text: number.format(value),
            }))}
          />
        </ChartCard>
        <ChartCard title={copy.charts.history} >
          <Columns
            label={copy.charts.history}
            copy={copy}
            items={data.history.map((entry) => {
              const name = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" }).format(new Date(`${entry.month}-01T00:00:00Z`));
              return {
                key: entry.month,
                label: name,
                title: `${name} ${entry.month.slice(0, 4)}`,
                value: entry.answered,
                text: `${number.format(entry.answered)} · ${format(copy.charts.exams, { n: number.format(entry.examsFinished) })}`,
              };
            })}
          />
        </ChartCard>
      </div>

      {data.red ? (
        <section aria-labelledby="stats-red">
          <h2 id="stats-red" className={styles.cardTitle}>
            {copy.red.title}
          </h2>
          <ChartCard title={copy.red.chart}>
            <Bars
              items={redItems.map((item) => {
                const counts = data.red!.monthCounts.byItem[item];
                return {
                  key: item,
                  label: copy.red.items[item],
                  value: counts.total,
                  text: number.format(counts.total),
                  detail: counts.total > 0 ? format(copy.red.detail, {
                          navaja: number.format(counts.navaja),
                          propia: number.format(counts.propia),
                          insertada: number.format(counts.insertada),
                        }) : "",
                };
              })}
              copy={copy}
            />
          </ChartCard>
          <p className={styles.allTime}>{format(copy.red.allTime, { n: number.format(data.red.allTime.total) })}</p>
          <p className={styles.allTime}>{copy.red.note}</p>
        </section>
      ) : null}

      <section className={styles.sponsor} aria-labelledby="stats-sponsor">
        <h2 id="stats-sponsor" className={styles.cardTitle}>
          {copy.sponsorTitle}
        </h2>
        <p>{summary}</p>
        <div>
          <button
            type="button"
            className={interactive.button}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? copy.copied : copy.copy}
          </button>
        </div>
      </section>
      <p className={styles.hint}>{copy.privacy}</p>
    </div>
  );
}

/* ---------- Pieces ---------- */

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className={styles.tile}>
      <p className={styles.tileLabel}>{label}</p>
      <p className={styles.tileValue}>{value}</p>
      {note ? <p className={styles.tileNote}>{note}</p> : null}
    </div>
  );
}

type Item = { key: string; label: string; value: number; text: string; title?: string; detail?: string };

function ChartCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.card} aria-label={title}>
      <h2 className={styles.cardTitle}>{title}</h2>
      {children}
    </section>
  );
}

/** Data table under every chart, for screen readers and exact values. */
function DataTable({ items, copy }: { items: Item[]; copy: Copy }) {
  return (
    <details className={styles.table}>
      <summary>{copy.table}</summary>
      <div className={interactive.scroll} tabIndex={0} role="region" aria-label={copy.table}>
        <table>
          <thead>
            <tr>
              <th scope="col">{copy.columns.label}</th>
              <th scope="col">{copy.columns.value}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.key}>
                <th scope="row">{item.title ?? item.label}</th>
                <td>
                  {item.text}
                  {item.detail ? ` · ${item.detail}` : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/** Horizontal bars with direct labels: one series, so no legend. */
function Bars({ items, copy }: { items: Item[]; copy: Copy }) {
  const max = Math.max(1, ...items.map((item) => item.value));
  const total = items.reduce((sum, item) => sum + item.value, 0);
  return (
    <>
      {total === 0 ? <p className={styles.empty}>{copy.empty}</p> : null}
      <ul className={styles.bars}>
        {items.map((item) => (
          <li key={item.key} className={styles.barRow} title={item.detail || undefined}>
            <span className={styles.barLabel}>{item.label}</span>
            <span className={styles.barTrack} aria-hidden="true">
              <span className={styles.barFill} style={{ width: `${(item.value / max) * 100}%` }} />
            </span>
            <span className={styles.barValue}>{item.text}</span>
            {item.detail ? <span className={styles.barDetail}>{item.detail}</span> : null}
          </li>
        ))}
      </ul>
      <DataTable items={items} copy={copy} />
    </>
  );
}

/** Vertical columns with a hover tooltip; values in the table below. */
function Columns({ items, label, copy, tickEvery = 1 }: { items: Item[]; label: string; copy: Copy; tickEvery?: number }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(1, ...items.map((item) => item.value));
  const total = items.reduce((sum, item) => sum + item.value, 0);
  // The SVG stretches to the card (preserveAspectRatio="none"); labels are HTML so their size never scales.
  const slot = 10;
  const width = items.length * slot;
  const height = 100;
  const gap = 0.6;
  const active = hovered === null ? null : items[hovered];
  return (
    <>
      {total === 0 ? <p className={styles.empty}>{copy.empty}</p> : null}
      <div className={styles.columns} onMouseLeave={() => setHovered(null)}>
        <p className={styles.tooltip} aria-hidden="true" data-visible={active ? "" : undefined}>
          {active ? `${active.title ?? active.label}: ${active.text}` : "\u00a0"}
        </p>
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label={label} className={styles.svg}>
          {items.map((item, i) => {
            const h = item.value === 0 ? 0 : Math.max(1.5, (item.value / max) * (height - 4));
            const x = i * slot + gap / 2;
            const w = slot - gap;
            const r = Math.min(1.2, h);
            return (
              <g key={item.key} onMouseEnter={() => setHovered(i)}>
                {/* Hit target: the whole column, taller than the mark. */}
                <rect x={i * slot} y={0} width={slot} height={height} fill="transparent" />
                {h > 0 ? (
                  <path
                    d={`M${x},${height} V${height - h + r} Q${x},${height - h} ${x + r},${height - h} H${x + w - r} Q${x + w},${height - h} ${x + w},${height - h + r} V${height} Z`}
                    className={hovered === i ? styles.colActive : styles.col}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>
        <div className={styles.ticks} aria-hidden="true" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
          {items.map((item, i) => (
            <span key={item.key}>{i % tickEvery === 0 || i === items.length - 1 ? item.label : ""}</span>
          ))}
        </div>
      </div>
      <DataTable items={items} copy={copy} />
    </>
  );
}
