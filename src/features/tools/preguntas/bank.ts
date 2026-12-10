import { allQuestions, topics, type Question } from "./questions";

export const MOCK_LENGTH = 20;

export type BankQuestion = Question & { topic: string };

/** mulberry32: small seeded PRNG, so a question shows the same option order on the server and in the browser. */
export function seededRandom(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A stable number for a string (FNV-1a), to seed per-question shuffles. */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return h;
}

/** The options in display order and which one is right. The correct answer is always options[0] in the data. */
export function displayOptions(question: Question, salt = 0): { options: string[]; correct: number } {
  const order = shuffle([0, 1, 2, 3], seededRandom(hash(question.id) + salt));
  return { options: order.map((i) => question.options[i]), correct: order.indexOf(0) };
}

/** Questions of the chosen topics ("todos" for all), in random order. */
export function questionsFor(topic: string, random: () => number): BankQuestion[] {
  const pool = topic === "todos" ? allQuestions : allQuestions.filter((question) => question.topic === topic);
  return shuffle(pool, random);
}

/**
 * A mock exam: MOCK_LENGTH questions spread across every topic as evenly as
 * possible (two per topic with ten topics), in random order.
 */
export function mockExam(random: () => number): BankQuestion[] {
  const perTopic = topics.map((topic) => shuffle(allQuestions.filter((question) => question.topic === topic.slug), random));
  const picked: BankQuestion[] = [];
  for (let round = 0; picked.length < MOCK_LENGTH; round++) {
    for (const list of shuffle(perTopic, random)) {
      if (picked.length < MOCK_LENGTH && list[round]) picked.push(list[round]);
    }
    if (round > 50) break;
  }
  return shuffle(picked, random);
}

export type MockAnswer = { id: string; topic: string; chosen: string | null; correct: string };

/** Score and per-topic results of a finished mock exam. */
export function markMock(answers: readonly MockAnswer[]) {
  const right = answers.filter((answer) => answer.chosen === answer.correct).length;
  const byTopic = new Map<string, { right: number; total: number }>();
  for (const answer of answers) {
    const entry = byTopic.get(answer.topic) ?? { right: 0, total: 0 };
    entry.total += 1;
    if (answer.chosen === answer.correct) entry.right += 1;
    byTopic.set(answer.topic, entry);
  }
  return { right, total: answers.length, byTopic };
}
