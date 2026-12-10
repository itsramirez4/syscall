"use client";

import { useEffect, useRef, useState } from "react";
import { useHydrated } from "@/components/hooks/useHydrated";
import { interactive } from "@/features/nexora/story/Interactive";
import { useFirstUse } from "@/features/tools/red/usage";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { MOCK_LENGTH, displayOptions, hash, markMock, mockExam, questionsFor, seededRandom, type BankQuestion, type MockAnswer } from "./bank";
import styles from "./QuestionBank.module.css";
import { topicBySlug, topics } from "./questions";

type Copy = Dictionary["tools"]["preguntas"];
type Mode = "practica" | "simulacro";
type Link = { mode: Mode; topic: string };

const DEFAULT_LINK: Link = { mode: "practica", topic: "todos" };

function readLink(): Link {
  if (typeof window === "undefined") return DEFAULT_LINK;
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("modo") === "simulacro" ? "simulacro" : "practica";
  const topic = params.get("tema") ?? "todos";
  return { mode, topic: topic === "todos" || topicBySlug(topic) ? topic : "todos" };
}

function writeLink(link: Link) {
  const params = new URLSearchParams(window.location.search);
  if (link.mode === "simulacro") params.set("modo", "simulacro");
  else params.delete("modo");
  if (link.mode === "practica" && link.topic !== "todos") params.set("tema", link.topic);
  else params.delete("tema");
  const query = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
}

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * Exam-style questions: practice by topic (instant feedback and explanation)
 * or a 20-question mock exam marked at the end. `?tema=…` and `?modo=simulacro`
 * make direct links. Without JavaScript the first question is shown, and each
 * topic has a static page with every question and answer.
 */
export function QuestionBank({ copy }: { copy: Copy }) {
  const hydrated = useHydrated();
  const [chosen, setChosen] = useState<Link | null>(null);
  const link = chosen ?? (hydrated ? readLink() : DEFAULT_LINK);
  const used = useFirstUse("preguntas", "propia");

  const change = (next: Partial<Link>) => {
    const value = { ...link, ...next };
    setChosen(value);
    writeLink(value);
  };

  return (
    <div className={styles.bank}>
      <div className={styles.controls}>
        <div className={styles.segmented} role="group" aria-label={copy.modeLabel}>
          {(["practica", "simulacro"] as const).map((mode) => (
            <button key={mode} type="button" className={interactive.button} aria-pressed={link.mode === mode} onClick={() => change({ mode })}>
              {copy.modes[mode]}
            </button>
          ))}
        </div>
        {link.mode === "practica" ? (
          <label className={styles.topicField}>
            <span>{copy.topicLabel}</span>
            <select className={styles.select} value={link.topic} onChange={(event) => change({ topic: event.target.value })}>
              <option value="todos">{copy.allTopics}</option>
              {topics.map((topic) => (
                <option key={topic.slug} value={topic.slug}>
                  {topic.title}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
      {link.mode === "practica" ? (
        <Practice key={link.topic} topic={link.topic} copy={copy} onUse={used} />
      ) : (
        <Mock copy={copy} onUse={used} />
      )}
    </div>
  );
}

/* ---------- Options ---------- */

type OptionsProps = {
  question: BankQuestion;
  name: string;
  picked: string | null;
  reveal: boolean;
  onPick: (option: string) => void;
  copy: Copy;
};

/** The four options as radio buttons; once revealed, the right and the chosen one are marked in words too. */
function Options({ question, name, picked, reveal, onPick, copy }: OptionsProps) {
  const { options } = displayOptions(question);
  const right = question.options[0];
  return (
    <fieldset className={styles.options} disabled={reveal}>
      <legend className={styles.question}>{question.q}</legend>
      {options.map((option, index) => {
        const state = reveal ? (option === right ? "right" : option === picked ? "wrong" : undefined) : undefined;
        return (
          <label key={option} className={styles.option} data-state={state} data-picked={option === picked ? "" : undefined}>
            <input type="radio" name={name} value={option} checked={option === picked} onChange={() => onPick(option)} />
            <span className={styles.letter} aria-hidden="true">
              {"ABCD"[index]}
            </span>
            <span className={styles.optionText}>{option}</span>
            {state === "right" ? <span className={styles.mark}>{copy.correctAnswer}</span> : null}
            {state === "wrong" ? <span className={styles.mark}>{copy.yourAnswer}</span> : null}
          </label>
        );
      })}
    </fieldset>
  );
}

/* ---------- Practice ---------- */

function Practice({ topic, copy, onUse }: { topic: string; copy: Copy; onUse: () => void }) {
  // The first round has a fixed order, so the server and the browser agree; later rounds are random.
  const [round, setRound] = useState(() => ({ questions: questionsFor(topic, seededRandom(hash(topic))), number: 0 }));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [failed, setFailed] = useState<BankQuestion[]>([]);
  const feedbackRef = useRef<HTMLParagraphElement>(null);

  const done = index >= round.questions.length;
  const question = round.questions[index];

  const pick = (option: string) => {
    if (picked !== null) return;
    onUse();
    setPicked(option);
    if (option === question.options[0]) setRight((n) => n + 1);
    else setFailed((list) => [...list, question]);
  };

  const next = () => {
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const restart = (questions: BankQuestion[]) => {
    setRound({ questions, number: round.number + 1 });
    setIndex(0);
    setPicked(null);
    setRight(0);
    setFailed([]);
  };

  useEffect(() => {
    if (picked !== null) feedbackRef.current?.focus();
  }, [picked]);

  if (done) {
    return (
      <section className={styles.card} aria-labelledby="round-done">
        <h2 id="round-done" className={styles.resultTitle} tabIndex={-1}>
          {format(copy.roundDone, { right, total: round.questions.length })}
        </h2>
        <div className={styles.actions}>
          {failed.length > 0 ? (
            <button type="button" className={interactive.button} data-primary="" onClick={() => restart(failed)}>
              {format(copy.reviewFailed, { n: failed.length })}
            </button>
          ) : null}
          <button
            type="button"
            className={interactive.button}
            data-primary={failed.length === 0 ? "" : undefined}
            onClick={() => restart(questionsFor(topic, Math.random))}
          >
            {copy.again}
          </button>
        </div>
      </section>
    );
  }

  const correct = picked === question.options[0];
  return (
    <section className={styles.card} aria-label={format(copy.counter, { n: index + 1, total: round.questions.length })}>
      <div className={styles.bar}>
        <span className={styles.counter}>
          {format(copy.counter, { n: index + 1, total: round.questions.length })} · {topicBySlug(question.topic)?.short}
        </span>
        <span className={styles.score}>{format(copy.score, { right, answered: index + (picked === null ? 0 : 1) })}</span>
      </div>
      <Options key={`${round.number}-${question.id}`} question={question} name={`q-${question.id}`} picked={picked} reveal={picked !== null} onPick={pick} copy={copy} />
      <p ref={feedbackRef} className={styles.verdict} data-state={picked === null ? undefined : correct ? "right" : "wrong"} tabIndex={-1} aria-live="polite">
        {picked === null ? "" : correct ? copy.right : format(copy.wrong, { answer: question.options[0] })}
      </p>
      {picked !== null ? (
        <>
          <p className={styles.explanation}>{question.explanation}</p>
          <div className={styles.actions}>
            <button type="button" className={interactive.button} data-primary="" onClick={next}>
              {copy.next} →
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}

/* ---------- Mock exam ---------- */

type MockState =
  | { phase: "intro" }
  | { phase: "running"; questions: BankQuestion[]; answers: Array<string | null>; index: number; started: number; now: number }
  | { phase: "done"; questions: BankQuestion[]; answers: Array<string | null>; seconds: number };

function Mock({ copy, onUse }: { copy: Copy; onUse: () => void }) {
  const mock = copy.mock;
  const [state, setState] = useState<MockState>({ phase: "intro" });

  // The clock only ticks while the exam is running.
  const running = state.phase === "running";
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setState((s) => (s.phase === "running" ? { ...s, now: Date.now() } : s)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (state.phase === "done") document.getElementById("mock-result")?.focus();
  }, [state.phase]);

  if (state.phase === "intro") {
    return (
      <section className={styles.card} aria-labelledby="mock-intro">
        <h2 id="mock-intro" className={styles.question}>
          {copy.modes.simulacro}
        </h2>
        <p className={styles.explanation}>{format(mock.intro, { total: MOCK_LENGTH })}</p>
        <div className={styles.actions}>
          <button
            type="button"
            className={interactive.button}
            data-primary=""
            onClick={() => {
              onUse();
              const now = Date.now();
              setState({ phase: "running", questions: mockExam(Math.random), answers: Array(MOCK_LENGTH).fill(null), index: 0, started: now, now });
            }}
          >
            {mock.start}
          </button>
        </div>
      </section>
    );
  }

  if (state.phase === "done") return <MockResult questions={state.questions} answers={state.answers} seconds={state.seconds} copy={copy} onRetry={() => setState({ phase: "intro" })} />;

  const question = state.questions[state.index];
  const last = state.index === state.questions.length - 1;
  const elapsed = Math.round((state.now - state.started) / 1000);
  const advance = () => {
    if (last) setState({ phase: "done", questions: state.questions, answers: state.answers, seconds: Math.round((Date.now() - state.started) / 1000) });
    else setState({ ...state, index: state.index + 1 });
  };

  return (
    <section className={styles.card} aria-label={format(copy.counter, { n: state.index + 1, total: state.questions.length })}>
      <div className={styles.bar}>
        <span className={styles.counter}>{format(copy.counter, { n: state.index + 1, total: state.questions.length })}</span>
        <span className={styles.score}>
          <span className="visually-hidden">{mock.time}: </span>
          {minutes(elapsed)}
        </span>
      </div>
      <progress className={styles.progress} max={state.questions.length} value={state.index} aria-hidden="true" />
      <Options
        key={question.id}
        question={question}
        name={`mock-${question.id}`}
        picked={state.answers[state.index]}
        reveal={false}
        onPick={(option) => setState({ ...state, answers: state.answers.map((answer, i) => (i === state.index ? option : answer)) })}
        copy={copy}
      />
      <div className={styles.actions}>
        <button type="button" className={interactive.button} data-primary="" onClick={advance}>
          {state.answers[state.index] === null && !last ? mock.skip : last ? mock.finish : `${copy.next} →`}
        </button>
        <button type="button" className={interactive.button} onClick={() => setState({ phase: "intro" })}>
          {mock.abandon}
        </button>
      </div>
    </section>
  );
}

function MockResult({
  questions,
  answers,
  seconds,
  copy,
  onRetry,
}: {
  questions: BankQuestion[];
  answers: Array<string | null>;
  seconds: number;
  copy: Copy;
  onRetry: () => void;
}) {
  const mock = copy.mock;
  const marked: MockAnswer[] = questions.map((question, i) => ({ id: question.id, topic: question.topic, chosen: answers[i], correct: question.options[0] }));
  const result = markMock(marked);
  const percent = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 0 }).format(result.right / result.total);
  const missed = questions.map((question, i) => ({ question, chosen: answers[i] })).filter(({ question, chosen }) => chosen !== question.options[0]);

  return (
    <section className={styles.card} aria-labelledby="mock-result">
      <h2 id="mock-result" className={styles.resultTitle} tabIndex={-1}>
        {format(mock.result, { right: result.right, total: result.total })}
      </h2>
      <p className={styles.explanation}>
        {format(mock.percent, { percent, time: minutes(seconds) })}. {result.right * 2 >= result.total ? mock.passed : mock.failed}
      </p>

      <table className={styles.table}>
        <caption className={styles.caption}>{mock.byTopic}</caption>
        <tbody>
          {topics.map((topic) => {
            const entry = result.byTopic.get(topic.slug);
            if (!entry) return null;
            return (
              <tr key={topic.slug} data-state={entry.right === entry.total ? "right" : entry.right === 0 ? "wrong" : undefined}>
                <th scope="row">{topic.title}</th>
                <td>
                  {entry.right} / {entry.total}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h3 className={styles.subTitle}>{mock.reviewTitle}</h3>
      {missed.length === 0 ? (
        <p className={styles.explanation}>{mock.noneFailed}</p>
      ) : (
        <ol className={styles.review}>
          {missed.map(({ question, chosen }) => (
            <li key={question.id}>
              <p className={styles.reviewQuestion}>{question.q}</p>
              <p className={styles.reviewWrong}>
                {copy.yourAnswer}: {chosen ?? mock.blank}
              </p>
              <p className={styles.reviewRight}>
                {copy.correctAnswer}: {question.options[0]}
              </p>
              <p className={styles.explanation}>{question.explanation}</p>
            </li>
          ))}
        </ol>
      )}
      <div className={styles.actions}>
        <button type="button" className={interactive.button} data-primary="" onClick={onRetry}>
          {mock.retry}
        </button>
      </div>
    </section>
  );
}
