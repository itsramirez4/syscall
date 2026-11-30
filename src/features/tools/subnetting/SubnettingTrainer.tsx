"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useHydrated } from "@/components/hooks/useHydrated";
import { Choices, NoScriptNotice, interactive } from "@/features/nexora/story/Interactive";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { formatIp, maskFromPrefix, networkOf, toBinary } from "@/lib/math/ipv4";
import {
  check,
  emptyStats,
  exerciseKinds,
  explain,
  fieldsByKind,
  generateExercise,
  levels,
  record,
  seededRandom,
  solve,
  weakestKind,
  type Answers,
  type Exercise,
  type ExerciseKind,
  type FieldId,
  type FieldResult,
  type Level,
  type Stats,
} from "./exercises";
import styles from "./SubnettingTrainer.module.css";

type Copy = Dictionary["tools"]["subnetting"];
type KindChoice = ExerciseKind | "mezcla";

/** Same seed on the server and in the browser: the first exercise (and the no-JS example) always match. */
const INITIAL_SEED = 2026;
const initialExercise = generateExercise("subred", "facil", seededRandom(INITIAL_SEED));

/** A new exercise of the chosen kind ("mezcla" picks one at random). Outside the component: it is not pure. */
function randomExercise(kind: KindChoice, level: Level): Exercise {
  const actual = kind === "mezcla" ? exerciseKinds[Math.floor(Math.random() * exerciseKinds.length)] : kind;
  return generateExercise(actual, level, Math.random);
}

type Outcome = { results: Partial<Record<FieldId, FieldResult>>; revealed: boolean };

/**
 * Subnetting trainer. Before hydration (and without JavaScript) it shows one
 * solved example; once hydrated, the reader picks a type and a level, answers
 * and checks. Statistics live in memory only: nothing is stored or sent.
 */
export function SubnettingTrainer({ copy }: { copy: Copy }) {
  const hydrated = useHydrated();
  const [kindChoice, setKindChoice] = useState<KindChoice>("subred");
  const [level, setLevel] = useState<Level>("facil");
  const [exercise, setExercise] = useState<Exercise>(initialExercise);
  const [count, setCount] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [stats, setStats] = useState<Stats>(emptyStats);

  // Keyboard flow: after "Check" focus goes to "Next"; on a new exercise, to its first answer.
  useEffect(() => {
    if (outcome) document.getElementById("trainer-next")?.focus();
  }, [outcome]);
  useEffect(() => {
    if (count > 1) document.querySelector<HTMLElement>("[data-first-answer]")?.focus();
  }, [count]);

  if (!hydrated) {
    return (
      <div className={styles.trainer}>
        <NoScriptNotice hydrated={hydrated} text={copy.noScript} />
        <section className={styles.card} aria-labelledby="trainer-prompt">
          <p className={styles.counter}>{format(copy.exerciseLabel, { n: 1 })}</p>
          <h2 id="trainer-prompt" className={styles.prompt}>
            {promptFor(initialExercise, copy)}
          </h2>
          <SolutionList exercise={initialExercise} copy={copy} />
          <Explanation exercise={initialExercise} copy={copy} />
        </section>
      </div>
    );
  }

  function newExercise(kind: KindChoice = kindChoice, nextLevel: Level = level) {
    setExercise(randomExercise(kind, nextLevel));
    setAnswers({});
    setOutcome(null);
    setCount((n) => n + 1);
  }

  function finish(results: Outcome["results"], revealed: boolean) {
    const correct = !revealed && Object.values(results).every((result) => result === "correct");
    setOutcome({ results, revealed });
    setStats((current) => record(current, exercise.kind, correct));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (outcome) return newExercise();
    finish(check(exercise, answers), false);
  }

  function answerSame(value: boolean) {
    if (outcome) return;
    const filled = { same: String(value) };
    setAnswers(filled);
    finish(check(exercise, filled), false);
  }

  const solution = solve(exercise);
  const allCorrect = outcome && !outcome.revealed && Object.values(outcome.results).every((r) => r === "correct");
  const verdict = !outcome ? "" : outcome.revealed ? copy.verdict.revealed : allCorrect ? copy.verdict.correct : copy.verdict.wrong;

  return (
    <div className={styles.layout}>
      <div className={styles.trainer}>
        <div className={styles.settings}>
          <Choices
            label={copy.kindLabel}
            items={(["mezcla", ...exerciseKinds] as const).map((kind) => ({
              key: kind,
              label: copy.kinds[kind],
              pressed: kindChoice === kind,
              onClick: () => {
                setKindChoice(kind);
                newExercise(kind, level);
              },
            }))}
          />
          <Choices
            label={copy.levelLabel}
            items={levels.map((item) => ({
              key: item,
              label: copy.levels[item],
              pressed: level === item,
              onClick: () => {
                setLevel(item);
                newExercise(kindChoice, item);
              },
            }))}
          />
        </div>

        <section className={styles.card} aria-labelledby="trainer-prompt">
          <p className={styles.counter}>
            {format(copy.exerciseLabel, { n: count })} · {copy.kinds[exercise.kind]}
          </p>
          <h2 id="trainer-prompt" className={styles.prompt}>
            {promptFor(exercise, copy)}
          </h2>

          <form className={styles.form} onSubmit={submit} noValidate>
            {exercise.kind === "misma-red" ? (
              <div className={styles.yesNo}>
                {([true, false] as const).map((value, index) => {
                  const chosen = answers.same === String(value);
                  const isSolution = solution.same === String(value);
                  return (
                    <button
                      key={String(value)}
                      data-first-answer={index === 0 ? "" : undefined}
                      type="button"
                      className={`${interactive.button} ${styles.yesNoButton}`}
                      aria-pressed={chosen}
                      data-state={outcome ? (isSolution ? "correct" : chosen ? "wrong" : undefined) : undefined}
                      disabled={outcome !== null}
                      onClick={() => answerSame(value)}
                    >
                      {value ? copy.yes : copy.no}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className={styles.fields}>
                {fieldsByKind[exercise.kind].map((field, index) => {
                  const result = outcome?.results[field];
                  const id = `field-${field}`;
                  return (
                    <div key={`${count}-${field}`} className={styles.field} data-state={result}>
                      <label htmlFor={id} className={styles.label}>
                        {fieldLabel(exercise, field, copy)}
                      </label>
                      <input
                        data-first-answer={index === 0 ? "" : undefined}
                        id={id}
                        className={styles.input}
                        value={outcome?.revealed ? solution[field] : (answers[field] ?? "")}
                        onChange={(event) => setAnswers((current) => ({ ...current, [field]: event.target.value }))}
                        readOnly={outcome !== null}
                        placeholder={placeholderFor(exercise, field, copy)}
                        inputMode={field === "hosts" ? "numeric" : "decimal"}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        aria-invalid={result && result !== "correct" ? true : undefined}
                        aria-describedby={result ? `${id}-result` : undefined}
                      />
                      {result && !outcome?.revealed ? (
                        <p id={`${id}-result`} className={styles.result}>
                          <span aria-hidden="true">{result === "correct" ? "✓ " : "✗ "}</span>
                          {format(copy.result[result], { answer: solution[field] })}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}

            <div className={styles.actions}>
              {outcome ? (
                <button key="next" id="trainer-next" type="submit" className={interactive.button} data-primary="">
                  {copy.next} →
                </button>
              ) : (
                <>
                  {exercise.kind !== "misma-red" ? (
                    <button key="check" type="submit" className={interactive.button} data-primary="">
                      {copy.check}
                    </button>
                  ) : null}
                  {/* Keyed, so React never turns this button into the submit button under the pointer. */}
                  <button
                    key="reveal"
                    type="button"
                    className={interactive.button}
                    onClick={() => {
                      setAnswers(solution);
                      finish(check(exercise, solution), true);
                    }}
                  >
                    {copy.reveal}
                  </button>
                </>
              )}
            </div>
          </form>

          <p className={styles.verdict} role="status" data-state={outcome ? (allCorrect ? "correct" : "wrong") : undefined}>
            {verdict}
          </p>

          {outcome ? <Explanation exercise={exercise} copy={copy} /> : null}
        </section>
      </div>

      <StatsPanel stats={stats} copy={copy} />
    </div>
  );
}

/* ---------- Pieces ---------- */

function promptFor(exercise: Exercise, copy: Copy): string {
  switch (exercise.kind) {
    case "subred":
      return format(copy.prompts.subred, { ip: formatIp(exercise.ip), prefix: exercise.prefix });
    case "mascara":
      return exercise.ask === "mask"
        ? format(copy.prompts.mask, { prefix: exercise.prefix })
        : format(copy.prompts.prefix, { mask: formatIp(maskFromPrefix(exercise.prefix)) });
    case "dimensionar":
      return exercise.need === "hosts"
        ? format(copy.prompts.hosts, { count: exercise.count })
        : format(copy.prompts.subnets, { count: exercise.count, base: exercise.base, network: formatIp(exercise.network) });
    case "misma-red":
      return format(copy.prompts.same, { prefix: exercise.prefix, a: formatIp(exercise.a), b: formatIp(exercise.b) });
  }
}

function fieldLabel(exercise: Exercise, field: FieldId, copy: Copy): string {
  if (field === "answer") return exercise.kind === "mascara" && exercise.ask === "mask" ? copy.fields.mask : copy.fields.prefix;
  if (field === "same") return copy.prompts.same;
  return copy.fields[field];
}

function placeholderFor(exercise: Exercise, field: FieldId, copy: Copy): string {
  if (field === "hosts") return copy.placeholders.number;
  if (field === "prefix" || (field === "answer" && exercise.kind === "mascara" && exercise.ask === "prefix")) {
    return copy.placeholders.prefix;
  }
  return copy.placeholders.address;
}

/** The solution as a definition list (no-JS example). */
function SolutionList({ exercise, copy }: { exercise: Exercise; copy: Copy }) {
  const solution = solve(exercise);
  return (
    <dl className={styles.solution}>
      {fieldsByKind[exercise.kind].map((field) => (
        <div key={field} className={styles.solutionRow}>
          <dt>{fieldLabel(exercise, field, copy)}</dt>
          <dd>{field === "same" ? copy.sameAnswer[solution.same as "true" | "false"] : solution[field]}</dd>
        </div>
      ))}
    </dl>
  );
}

function Explanation({ exercise, copy }: { exercise: Exercise; copy: Copy }) {
  const binaryIp = exercise.kind === "subred" ? exercise.ip : exercise.kind === "misma-red" ? exercise.a : null;
  const prefix = "prefix" in exercise ? exercise.prefix : null;
  return (
    <div className={styles.explanation}>
      <h3 className={styles.explanationTitle}>{copy.explanationTitle}</h3>
      <ol className={styles.steps}>
        {explain(exercise).map((step) => (
          <li key={step.key}>{format(copy.explain[step.key as keyof Copy["explain"]], step.values)}</li>
        ))}
      </ol>
      {prefix !== null ? <BinaryView ip={binaryIp} prefix={prefix} copy={copy} /> : null}
    </div>
  );
}

/** IP, mask and network in binary, with the network bits highlighted. */
function BinaryView({ ip, prefix, copy }: { ip: number | null; prefix: number; copy: Copy }) {
  const mask = maskFromPrefix(prefix);
  const rows = [
    ...(ip !== null ? [{ label: copy.binary.ip, value: ip }] : []),
    { label: copy.binary.mask, value: mask },
    ...(ip !== null ? [{ label: copy.binary.network, value: networkOf(ip, prefix) }] : []),
  ];
  return (
    <figure className={styles.binary}>
      <figcaption className={styles.binaryTitle}>
        {copy.binary.title} · <span className={styles.binaryLegend}>{copy.binary.legend}</span>
      </figcaption>
      <div className={interactive.scroll}>
        <table className={styles.binaryTable}>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  <BinaryBits value={row.value} prefix={prefix} />
                </td>
                <td className={styles.binaryDecimal}>{formatIp(row.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function BinaryBits({ value, prefix }: { value: number; prefix: number }) {
  const text = toBinary(value);
  let bit = 0;
  return (
    <span className={styles.bits}>
      {[...text].map((char, index) => {
        if (char === ".") {
          return (
            <span key={index} className={styles.dot}>
              .
            </span>
          );
        }
        const network = bit++ < prefix;
        return (
          <span key={index} className={network ? styles.netBit : styles.hostBit}>
            {char}
          </span>
        );
      })}
    </span>
  );
}

function StatsPanel({ stats, copy }: { stats: Stats; copy: Copy }) {
  const answered = Object.values(stats.byKind).some((entry) => entry.total > 0);
  const weakest = weakestKind(stats);
  return (
    <aside className={styles.stats} aria-labelledby="trainer-stats">
      <h2 id="trainer-stats" className={styles.statsTitle}>
        {copy.stats.title}
      </h2>
      {answered ? (
        <>
          <dl className={styles.streaks}>
            <div>
              <dt>{copy.stats.streak}</dt>
              <dd>{stats.streak}</dd>
            </div>
            <div>
              <dt>{copy.stats.best}</dt>
              <dd>{stats.best}</dd>
            </div>
          </dl>
          <h3 className={styles.statsSubtitle}>{copy.stats.byKind}</h3>
          <ul className={styles.byKind}>
            {exerciseKinds
              .filter((kind) => stats.byKind[kind].total > 0)
              .map((kind) => {
                const { correct, total } = stats.byKind[kind];
                return (
                  <li key={kind}>
                    <span>{copy.kinds[kind]}</span>
                    <span className={styles.rate}>{format(copy.stats.rate, { correct, total })}</span>
                    <span className={styles.bar} aria-hidden="true">
                      <span style={{ width: `${(correct / total) * 100}%` }} />
                    </span>
                  </li>
                );
              })}
          </ul>
          {weakest ? <p className={styles.weakest}>{format(copy.stats.weakest, { kind: copy.kinds[weakest] })}</p> : null}
        </>
      ) : (
        <p className={styles.statsEmpty}>{copy.stats.empty}</p>
      )}
      <p className={styles.statsNote}>{copy.stats.note}</p>
    </aside>
  );
}
