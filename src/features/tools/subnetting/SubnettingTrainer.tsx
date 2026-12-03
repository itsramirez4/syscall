"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useHydrated } from "@/components/hooks/useHydrated";
import { Choices, NoScriptNotice, interactive } from "@/features/nexora/story/Interactive";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { formatIp, maskFromPrefix, networkOf, toBinary } from "@/lib/math/ipv4";
import {
  EXAM_LENGTH,
  check,
  defaultLink,
  emptyStats,
  examExercises,
  examScore,
  exerciseKinds,
  explain,
  fieldsOf,
  formatDuration,
  generateExercise,
  isCorrect,
  kindChoices,
  levels,
  linkQuery,
  modes,
  readLink,
  record,
  rowName,
  seededRandom,
  solve,
  weakestKind,
  wildcardOf,
  type Answers,
  type Exercise,
  type ExerciseKind,
  type Field,
  type FieldResult,
  type KindChoice,
  type Level,
  type Stats,
  type TrainerLink,
} from "./exercises";
import { drawShareCard } from "./shareCard";
import { track } from "./track";
import styles from "./SubnettingTrainer.module.css";

type Copy = Dictionary["tools"]["subnetting"];

/** Same seed on the server and in the browser: the first exercise (and the no-JS example) always match. */
const INITIAL_SEED = 2026;
const initialExercise = generateExercise("subred", "facil", seededRandom(INITIAL_SEED));

/* Not pure (randomness, the URL): kept outside the components. */

function randomExercise(kind: KindChoice, level: Level): Exercise {
  const actual = kind === "mezcla" ? exerciseKinds[Math.floor(Math.random() * exerciseKinds.length)] : kind;
  return generateExercise(actual, level, Math.random);
}

function linkFromUrl(): TrainerLink {
  return typeof window === "undefined" ? defaultLink : readLink(window.location.search);
}

/** Keeps the address bar in step with the choices, so it can be copied as a direct link. */
function writeLink(link: TrainerLink) {
  try {
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${linkQuery(link)}${window.location.hash}`);
  } catch {
    // A sandboxed frame may refuse; the trainer works the same without it.
  }
}

type Outcome = { results: Record<string, FieldResult>; revealed: boolean };

/**
 * Subnetting trainer. Before hydration (and without JavaScript) it shows one
 * solved example. Once hydrated: practice (answer, check, read the explanation)
 * or a timed 10-question exam with a shareable result. `?tipo=…&nivel=…&modo=examen`
 * opens it on a given type, level and mode. Nothing is stored or sent.
 */
export function SubnettingTrainer({ copy }: { copy: Copy }) {
  const hydrated = useHydrated();
  const [link, setLink] = useState<TrainerLink>(linkFromUrl);
  const [stats, setStats] = useState<Stats>(emptyStats);
  // The seeded example is shown once, as the first practice exercise, only if the link did not ask for something else.
  const [seedUsed, setSeedUsed] = useState(false);

  if (!hydrated) {
    return (
      <div className={styles.trainer}>
        <NoScriptNotice hydrated={hydrated} text={copy.noScript} />
        <section className={styles.card} aria-labelledby="trainer-prompt">
          <p className={styles.counter}>{format(copy.exerciseLabel, { n: 1 })}</p>
          <Prompt exercise={initialExercise} copy={copy} />
          <SolutionList exercise={initialExercise} copy={copy} />
          <Explanation exercise={initialExercise} copy={copy} />
        </section>
      </div>
    );
  }

  function change(next: Partial<TrainerLink>) {
    const merged = { ...link, ...next };
    setLink(merged);
    setSeedUsed(true);
    writeLink(merged);
  }

  const useSeed = !seedUsed && link.kind === "subred" && link.level === "facil";
  const key = `${link.mode}-${link.kind}-${link.level}`;

  return (
    <div className={link.mode === "practica" ? styles.layout : styles.examLayout}>
      <div className={styles.trainer}>
        <div className={styles.settings}>
          <Choices
            label={copy.modeLabel}
            items={modes.map((mode) => ({
              key: mode,
              label: copy.modes[mode],
              pressed: link.mode === mode,
              onClick: () => change({ mode }),
            }))}
          />
          <Choices
            label={copy.kindLabel}
            items={kindChoices.map((kind) => ({
              key: kind,
              label: copy.kinds[kind],
              pressed: link.kind === kind,
              onClick: () => change({ kind }),
            }))}
          />
          <Choices
            label={copy.levelLabel}
            items={levels.map((level) => ({
              key: level,
              label: copy.levels[level],
              pressed: link.level === level,
              onClick: () => change({ level }),
            }))}
          />
        </div>

        {link.mode === "practica" ? (
          <Practice
            key={key}
            kind={link.kind}
            level={link.level}
            copy={copy}
            start={useSeed ? initialExercise : undefined}
            onAnswered={(kind, correct) => {
              setSeedUsed(true);
              setStats((current) => record(current, kind, correct));
            }}
          />
        ) : (
          <Exam key={key} kind={link.kind} level={link.level} copy={copy} onPractice={() => change({ mode: "practica" })} />
        )}
      </div>

      {link.mode === "practica" ? <StatsPanel stats={stats} copy={copy} /> : null}
    </div>
  );
}

/* ---------- Practice ---------- */

type PracticeProps = {
  kind: KindChoice;
  level: Level;
  copy: Copy;
  start?: Exercise;
  onAnswered: (kind: ExerciseKind, correct: boolean) => void;
};

function Practice({ kind, level, copy, start, onAnswered }: PracticeProps) {
  const [exercise, setExercise] = useState<Exercise>(() => start ?? randomExercise(kind, level));
  const [count, setCount] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  // Keyboard flow: after "Check" focus goes to "Next"; on a new exercise, to its first answer.
  useEffect(() => {
    if (outcome) document.getElementById("trainer-next")?.focus();
  }, [outcome]);
  useEffect(() => {
    if (count > 1) document.querySelector<HTMLElement>("[data-first-answer]")?.focus();
  }, [count]);

  function next() {
    setExercise(randomExercise(kind, level));
    setAnswers({});
    setOutcome(null);
    setCount((n) => n + 1);
  }

  function finish(results: Outcome["results"], revealed: boolean) {
    const correct = !revealed && isCorrect(results);
    setOutcome({ results, revealed });
    onAnswered(exercise.kind, correct);
    track({ tool: "subnetting", event: "practice", kind: exercise.kind, level, result: revealed ? "revealed" : correct ? "correct" : "wrong" });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (outcome) return next();
    finish(check(exercise, answers), false);
  }

  const solution = solve(exercise);
  const allCorrect = outcome !== null && !outcome.revealed && isCorrect(outcome.results);
  const verdict = !outcome ? "" : outcome.revealed ? copy.verdict.revealed : allCorrect ? copy.verdict.correct : copy.verdict.wrong;
  const shown = outcome?.revealed ? solution : answers;

  return (
    <section className={styles.card} aria-labelledby="trainer-prompt">
      <p className={styles.counter}>
        {format(copy.exerciseLabel, { n: count })} · {copy.kinds[exercise.kind]}
      </p>
      <Prompt exercise={exercise} copy={copy} />

      <form className={styles.form} onSubmit={submit} noValidate>
        {exercise.kind === "misma-red" ? (
          <YesNo
            copy={copy}
            value={answers.same}
            solution={outcome ? solution.same : undefined}
            disabled={outcome !== null}
            onChoose={(value) => {
              const filled = { same: value };
              setAnswers(filled);
              finish(check(exercise, filled), false);
            }}
          />
        ) : (
          <Fields
            exercise={exercise}
            copy={copy}
            values={shown}
            readOnly={outcome !== null}
            results={outcome && !outcome.revealed ? outcome.results : undefined}
            solution={solution}
            idPrefix={`p${count}`}
            onChange={(id, value) => setAnswers((current) => ({ ...current, [id]: value }))}
          />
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
  );
}

/* ---------- Exam ---------- */

type ExamProps = { kind: KindChoice; level: Level; copy: Copy; onPractice: () => void };
type ExamState =
  | { phase: "intro" }
  | { phase: "running"; exercises: Exercise[]; answers: Answers[]; index: number; startedAt: number }
  | { phase: "done"; exercises: Exercise[]; answers: Answers[]; elapsed: number };

function Exam({ kind, level, copy, onPractice }: ExamProps) {
  const [state, setState] = useState<ExamState>({ phase: "intro" });
  const [now, setNow] = useState(0);
  const exam = copy.exam;
  const kindName = copy.kinds[kind];
  const levelName = copy.levelNames[level];

  // The clock only ticks while an exam is running.
  useEffect(() => {
    if (state.phase !== "running") return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [state.phase]);

  // Move focus to the new question, or to the result.
  const index = state.phase === "running" ? state.index : -1;
  useEffect(() => {
    if (state.phase === "running") document.querySelector<HTMLElement>("[data-first-answer]")?.focus();
    if (state.phase === "done") document.getElementById("exam-result")?.focus();
  }, [state.phase, index]);

  function begin() {
    track({ tool: "subnetting", event: "exam-start", kind, level });
    const startedAt = Date.now();
    setNow(startedAt);
    setState({
      phase: "running",
      exercises: examExercises(kind, level, Math.random),
      answers: Array.from({ length: EXAM_LENGTH }, () => ({})),
      index: 0,
      startedAt,
    });
  }

  if (state.phase === "intro") {
    return (
      <section className={styles.card} aria-labelledby="exam-intro">
        <h2 id="exam-intro" className={styles.prompt}>
          {copy.modes.examen} · {kindName}
        </h2>
        <p className={styles.examIntro}>{format(exam.intro, { total: EXAM_LENGTH, kind: kindName, level: levelName })}</p>
        <div className={styles.actions}>
          <button type="button" className={interactive.button} data-primary="" onClick={begin}>
            {exam.start}
          </button>
        </div>
      </section>
    );
  }

  if (state.phase === "done") {
    return (
      <ExamResult
        exercises={state.exercises}
        answers={state.answers}
        elapsed={state.elapsed}
        kind={kind}
        level={level}
        copy={copy}
        onRetry={begin}
        onPractice={onPractice}
      />
    );
  }

  const running = state;
  const exercise = running.exercises[running.index];
  const answers = running.answers[running.index];
  const last = running.index === EXAM_LENGTH - 1;

  function setAnswer(id: string, value: string) {
    setState({
      ...running,
      answers: running.answers.map((current, i) => (i === running.index ? { ...current, [id]: value } : current)),
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (last) {
      track({ tool: "subnetting", event: "exam-done", kind, level, score: examScore(running.exercises, running.answers) });
      setState({ phase: "done", exercises: running.exercises, answers: running.answers, elapsed: Date.now() - running.startedAt });
    } else {
      setState({ ...running, index: running.index + 1 });
    }
  }

  return (
    <section className={styles.card} aria-labelledby="trainer-prompt">
      <div className={styles.examBar}>
        <p className={styles.counter}>
          {format(exam.question, { n: running.index + 1, total: EXAM_LENGTH })} · {copy.kinds[exercise.kind]}
        </p>
        <p className={styles.timer}>
          <span className="visually-hidden">{exam.time}: </span>
          <span aria-hidden="true">⏱ </span>
          {formatDuration(now - running.startedAt)}
        </p>
      </div>
      <div
        className={styles.progress}
        role="progressbar"
        aria-label={format(exam.question, { n: running.index + 1, total: EXAM_LENGTH })}
        aria-valuemin={0}
        aria-valuemax={EXAM_LENGTH}
        aria-valuenow={running.index}
      >
        <span style={{ width: `${(running.index / EXAM_LENGTH) * 100}%` }} />
      </div>
      <Prompt exercise={exercise} copy={copy} />

      <form className={styles.form} onSubmit={submit} noValidate>
        {exercise.kind === "misma-red" ? (
          <YesNo copy={copy} value={answers.same} select onChoose={(value) => setAnswer("same", value)} />
        ) : (
          <Fields exercise={exercise} copy={copy} values={answers} idPrefix={`e${running.index}`} onChange={setAnswer} />
        )}
        <div className={styles.actions}>
          <button key={last ? "finish" : "next"} type="submit" className={interactive.button} data-primary="">
            {last ? exam.finish : `${exam.next} →`}
          </button>
          <button type="button" className={interactive.button} onClick={() => setState({ phase: "intro" })}>
            {exam.abandon}
          </button>
        </div>
      </form>
    </section>
  );
}

type ExamResultProps = {
  exercises: Exercise[];
  answers: Answers[];
  elapsed: number;
  kind: KindChoice;
  level: Level;
  copy: Copy;
  onRetry: () => void;
  onPractice: () => void;
};

function ExamResult({ exercises, answers, elapsed, kind, level, copy, onRetry, onPractice }: ExamResultProps) {
  const exam = copy.exam;
  const score = examScore(exercises, answers);
  const time = formatDuration(elapsed);
  const kindName = copy.kinds[kind];
  const levelName = copy.levelNames[level];
  const [message, setMessage] = useState("");

  function shareDetails() {
    const url = `${window.location.origin}${window.location.pathname}${linkQuery({ kind, level, mode: "examen" })}`;
    const text = format(exam.shareText, { score, total: EXAM_LENGTH, kind: kindName, level: levelName, time });
    return { url, text };
  }

  function card() {
    return drawShareCard({
      brand: "SYSCALL TOOLS",
      score: format(exam.cardScore, { score, total: EXAM_LENGTH }),
      subject: exam.cardSubject,
      detail: format(exam.cardDetail, { kind: kindName, level: levelName, time }),
      cta: exam.cardCta,
      url: `${window.location.host}${window.location.pathname}`,
    });
  }

  async function share() {
    const { url, text } = shareDetails();
    try {
      const file = new File([await card()], "syscall-subnetting.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text, url });
        return;
      }
      if (typeof navigator.share === "function") {
        await navigator.share({ text, url });
        return;
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setMessage(exam.copied);
    } catch {
      setMessage(`${text} ${url}`);
    }
  }

  async function download() {
    const href = URL.createObjectURL(await card());
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = "syscall-subnetting.png";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(href), 10_000);
  }

  return (
    <section className={styles.card} aria-labelledby="exam-result">
      <h2 id="exam-result" className={styles.resultTitle} tabIndex={-1}>
        {exam.resultTitle}
      </h2>
      <p className={styles.score}>
        <span className={styles.scoreValue}>{format(exam.score, { score, total: EXAM_LENGTH })}</span>{" "}
        <span className={styles.scoreTime}>{format(exam.timeTaken, { time })}</span>
      </p>
      <p className={styles.examIntro}>
        {kindName} · {copy.levels[level]}
      </p>
      <div className={styles.actions}>
        <button type="button" className={interactive.button} data-primary="" onClick={share}>
          {exam.share}
        </button>
        <button type="button" className={interactive.button} onClick={download}>
          {exam.download}
        </button>
      </div>
      <p className={styles.shareMessage} role="status">
        {message}
      </p>

      <h3 className={styles.explanationTitle}>{exam.review}</h3>
      <ol className={styles.review}>
        {exercises.map((exercise, i) => {
          const results = check(exercise, answers[i]);
          const right = isCorrect(results);
          return (
            <li key={i} className={styles.reviewItem} data-state={right ? "correct" : "wrong"}>
              <p className={styles.reviewHead}>
                <span aria-hidden="true">{right ? "✓" : "✗"} </span>
                <strong>{format(exam.reviewItem, { n: i + 1 })}</strong> · {right ? exam.right : exam.wrong} ·{" "}
                {copy.kinds[exercise.kind]}
              </p>
              <p className={styles.reviewPrompt}>{promptText(exercise, copy)}</p>
              <details className={styles.reviewDetails}>
                <summary>{exam.details}</summary>
                <AnswerTable
                  exercise={exercise}
                  answers={answers[i]}
                  results={results}
                  copy={copy}
                  label={`${format(exam.reviewItem, { n: i + 1 })} · ${exam.details}`}
                />
                <Explanation exercise={exercise} copy={copy} context={format(exam.reviewItem, { n: i + 1 })} />
              </details>
            </li>
          );
        })}
      </ol>

      <div className={styles.actions}>
        <button type="button" className={interactive.button} data-primary="" onClick={onRetry}>
          {exam.retry}
        </button>
        <button type="button" className={interactive.button} onClick={onPractice}>
          {exam.practice}
        </button>
      </div>
    </section>
  );
}

/* ---------- Pieces ---------- */

function promptText(exercise: Exercise, copy: Copy): string {
  switch (exercise.kind) {
    case "subred":
      return format(copy.prompts.subred, { ip: formatIp(exercise.ip), prefix: exercise.prefix });
    case "mascara":
      return exercise.ask === "mask"
        ? format(copy.prompts.mask, { prefix: exercise.prefix })
        : format(copy.prompts.prefix, { mask: formatIp(maskFromPrefix(exercise.prefix)) });
    case "wildcard":
      return exercise.ask === "wildcard"
        ? format(copy.prompts.wildcardFromNetwork, { network: formatIp(exercise.network), prefix: exercise.prefix })
        : format(copy.prompts.wildcardToPrefix, { network: formatIp(exercise.network), wildcard: formatIp(wildcardOf(exercise.prefix)) });
    case "dimensionar":
      return exercise.need === "hosts"
        ? format(copy.prompts.hosts, { count: exercise.count })
        : format(copy.prompts.subnets, { count: exercise.count, base: exercise.base, network: formatIp(exercise.network) });
    case "misma-red":
      return format(copy.prompts.same, { prefix: exercise.prefix, a: formatIp(exercise.a), b: formatIp(exercise.b) });
    case "vlsm":
      return `${format(copy.prompts.vlsm, { network: formatIp(exercise.network), base: exercise.base })} ${exercise.hosts
        .map((hosts, row) => format(copy.prompts.vlsmRequest, { name: rowName(row), hosts }))
        .join(" · ")}`;
  }
}

/** The question; VLSM requests are listed under it. */
function Prompt({ exercise, copy }: { exercise: Exercise; copy: Copy }) {
  if (exercise.kind !== "vlsm") {
    return (
      <h2 id="trainer-prompt" className={styles.prompt}>
        {promptText(exercise, copy)}
      </h2>
    );
  }
  return (
    <div className={styles.promptGroup}>
      <h2 id="trainer-prompt" className={styles.prompt}>
        {format(copy.prompts.vlsm, { network: formatIp(exercise.network), base: exercise.base })}
      </h2>
      <ul className={styles.requests}>
        {exercise.hosts.map((hosts, row) => (
          <li key={row}>{format(copy.prompts.vlsmRequest, { name: rowName(row), hosts })}</li>
        ))}
      </ul>
    </div>
  );
}

function fieldLabel(field: Field, copy: Copy): string {
  return copy.fields[field.name as keyof Copy["fields"]];
}

function placeholderFor(field: Field, copy: Copy): string {
  if (field.type === "number") return copy.placeholders.number;
  if (field.type === "prefix") return copy.placeholders.prefix;
  return copy.placeholders.address;
}

type FieldsProps = {
  exercise: Exercise;
  copy: Copy;
  values: Answers;
  idPrefix: string;
  readOnly?: boolean;
  results?: Record<string, FieldResult>;
  solution?: Record<string, string>;
  onChange: (id: string, value: string) => void;
};

/** Answer inputs; VLSM gets one group per request. */
function Fields({ exercise, copy, values, idPrefix, readOnly = false, results, solution, onChange }: FieldsProps) {
  const fields = fieldsOf(exercise);

  function input(field: Field, first: boolean) {
    const result = results?.[field.id];
    const id = `${idPrefix}-${field.id.replace(".", "-")}`;
    return (
      <div key={id} className={styles.field} data-state={result}>
        <label htmlFor={id} className={styles.label}>
          {fieldLabel(field, copy)}
          {field.row !== undefined ? <span className="visually-hidden"> · {rowName(field.row)}</span> : null}
        </label>
        <input
          data-first-answer={first ? "" : undefined}
          id={id}
          className={styles.input}
          value={values[field.id] ?? ""}
          onChange={(event) => onChange(field.id, event.target.value)}
          readOnly={readOnly}
          placeholder={placeholderFor(field, copy)}
          inputMode={field.type === "number" ? "numeric" : "decimal"}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-invalid={result && result !== "correct" ? true : undefined}
          aria-describedby={result ? `${id}-result` : undefined}
        />
        {result && solution ? (
          <p id={`${id}-result`} className={styles.result}>
            <span aria-hidden="true">{result === "correct" ? "✓ " : "✗ "}</span>
            {format(copy.result[result], { answer: solution[field.id] })}
          </p>
        ) : null}
      </div>
    );
  }

  if (exercise.kind !== "vlsm") {
    return <div className={styles.fields}>{fields.map((field, i) => input(field, i === 0))}</div>;
  }
  return (
    <div className={styles.vlsmRows}>
      {exercise.hosts.map((hosts, row) => (
        <fieldset key={row} className={styles.vlsmRow}>
          <legend className={styles.vlsmLegend}>{format(copy.vlsmRowLabel, { name: rowName(row), hosts })}</legend>
          <div className={styles.vlsmFields}>
            {fields.filter((field) => field.row === row).map((field, i) => input(field, row === 0 && i === 0))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

type YesNoProps = {
  copy: Copy;
  value?: string;
  /** After checking: the right answer, to colour the buttons. */
  solution?: string;
  disabled?: boolean;
  /** Exam: buttons select an answer instead of submitting it. */
  select?: boolean;
  onChoose: (value: string) => void;
};

function YesNo({ copy, value, solution, disabled = false, select = false, onChoose }: YesNoProps) {
  return (
    <div className={styles.yesNo} role={select ? "group" : undefined} aria-labelledby={select ? "trainer-prompt" : undefined}>
      {(["true", "false"] as const).map((option, index) => {
        const chosen = value === option;
        const state = solution === undefined ? undefined : solution === option ? "correct" : chosen ? "wrong" : undefined;
        return (
          <button
            key={option}
            data-first-answer={index === 0 ? "" : undefined}
            type="button"
            className={`${interactive.button} ${styles.yesNoButton}`}
            aria-pressed={chosen}
            data-state={state}
            data-selected={select && chosen ? "" : undefined}
            disabled={disabled}
            onClick={() => onChoose(option)}
          >
            {option === "true" ? copy.yes : copy.no}
          </button>
        );
      })}
    </div>
  );
}

function displayValue(field: Field, value: string, copy: Copy): string {
  if (field.type === "yesno") return value === "true" ? copy.sameAnswer.true : value === "false" ? copy.sameAnswer.false : value;
  return value;
}

/** The solution as a definition list (no-JS example). */
function SolutionList({ exercise, copy }: { exercise: Exercise; copy: Copy }) {
  const solution = solve(exercise);
  return (
    <dl className={styles.solution}>
      {fieldsOf(exercise).map((field) => (
        <div key={field.id} className={styles.solutionRow}>
          <dt>
            {field.row !== undefined ? `${rowName(field.row)} · ` : ""}
            {fieldLabel(field, copy)}
          </dt>
          <dd>{displayValue(field, solution[field.id], copy)}</dd>
        </div>
      ))}
    </dl>
  );
}

type AnswerTableProps = { exercise: Exercise; answers: Answers; results: Record<string, FieldResult>; copy: Copy; label: string };

/** Exam review: what the student wrote next to the solution. */
function AnswerTable({ exercise, answers, results, copy, label }: AnswerTableProps) {
  const solution = solve(exercise);
  return (
    // Focusable, so the table can be scrolled with the keyboard when it overflows on a phone.
    <div className={interactive.scroll} tabIndex={0} role="region" aria-label={label}>
      <table className={styles.answerTable}>
        <thead>
          <tr>
            <td />
            <th scope="col">{copy.exam.yourAnswer}</th>
            <th scope="col">{copy.exam.solution}</th>
          </tr>
        </thead>
        <tbody>
          {fieldsOf(exercise).map((field) => {
            const given = (answers[field.id] ?? "").trim();
            return (
              <tr key={field.id} data-state={results[field.id]}>
                <th scope="row">
                  {field.row !== undefined ? `${rowName(field.row)} · ` : ""}
                  {fieldLabel(field, copy)}
                </th>
                <td>
                  <span aria-hidden="true">{results[field.id] === "correct" ? "✓ " : "✗ "}</span>
                  {given ? displayValue(field, given, copy) : copy.exam.unanswered}
                </td>
                <td>{displayValue(field, solution[field.id], copy)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** `context` names the exercise when several explanations share a page (the exam review). */
function Explanation({ exercise, copy, context }: { exercise: Exercise; copy: Copy; context?: string }) {
  const regionLabel = context ? `${context} · ${copy.binary.title}` : copy.binary.title;
  let binary: ReactNode = null;
  if (exercise.kind === "subred" || exercise.kind === "misma-red") {
    const ip = exercise.kind === "subred" ? exercise.ip : exercise.a;
    binary = (
      <BinaryView
        prefix={exercise.prefix}
        rows={[
          { label: copy.binary.ip, value: ip },
          { label: copy.binary.mask, value: maskFromPrefix(exercise.prefix) },
          { label: copy.binary.network, value: networkOf(ip, exercise.prefix) },
        ]}
        copy={copy}
        regionLabel={regionLabel}
      />
    );
  } else if (exercise.kind === "mascara") {
    binary = (
      <BinaryView
        prefix={exercise.prefix}
        rows={[{ label: copy.binary.mask, value: maskFromPrefix(exercise.prefix) }]}
        copy={copy}
        regionLabel={regionLabel}
      />
    );
  } else if (exercise.kind === "wildcard") {
    binary = (
      <BinaryView
        prefix={exercise.prefix}
        rows={[
          { label: copy.binary.mask, value: maskFromPrefix(exercise.prefix) },
          { label: copy.binaryWildcard, value: wildcardOf(exercise.prefix) },
        ]}
        copy={copy}
        regionLabel={regionLabel}
      />
    );
  }
  return (
    <div className={styles.explanation}>
      <h3 className={styles.explanationTitle}>{copy.explanationTitle}</h3>
      <ol className={styles.steps}>
        {explain(exercise).map((step, i) => (
          <li key={`${step.key}-${i}`}>{format(copy.explain[step.key as keyof Copy["explain"]], step.values)}</li>
        ))}
      </ol>
      {binary}
    </div>
  );
}

/** Values in binary, with the network bits highlighted. */
type BinaryViewProps = { prefix: number; rows: Array<{ label: string; value: number }>; copy: Copy; regionLabel: string };

function BinaryView({ prefix, rows, copy, regionLabel }: BinaryViewProps) {
  return (
    <figure className={styles.binary}>
      <figcaption className={styles.binaryTitle}>
        {copy.binary.title} · <span className={styles.binaryLegend}>{copy.binary.legend}</span>
      </figcaption>
      <div className={interactive.scroll} tabIndex={0} role="region" aria-label={regionLabel}>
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
