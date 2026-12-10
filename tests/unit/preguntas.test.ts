import { describe, expect, it } from "vitest";
import { MOCK_LENGTH, displayOptions, markMock, mockExam, questionsFor, seededRandom } from "@/features/tools/preguntas/bank";
import { allQuestions, topicBySlug, topics } from "@/features/tools/preguntas/questions";
import { formatIp, parseIp } from "@/lib/math/ipv4";
import { subnetFacts } from "@/features/tools/red/calculator";
import { compressIpv6, parseIpv6Address } from "@/features/tools/red/ipv6";

const correct = (id: string) => allQuestions.find((question) => question.id === id)!.options[0];

describe("question bank data", () => {
  it("has unique ids and topic slugs, and enough questions per topic", () => {
    const ids = allQuestions.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(topics.map((topic) => topic.slug)).size).toBe(topics.length);
    for (const topic of topics) expect(topic.questions.length, topic.slug).toBeGreaterThanOrEqual(10);
    expect(topicBySlug("ipv6")?.title).toBe("IPv6");
  });

  it("every question has four different options, an explanation and no 'all of the above'", () => {
    for (const question of allQuestions) {
      expect(new Set(question.options).size, question.id).toBe(4);
      expect(question.q.trim().endsWith("?"), question.id).toBe(true);
      expect(question.explanation.length, question.id).toBeGreaterThan(30);
      for (const option of question.options) {
        expect(option.trim(), question.id).not.toBe("");
        expect(option, question.id).not.toMatch(/todas las anteriores|ninguna de las anteriores/i);
      }
    }
  });

  it("calculated answers agree with the verified calculators", () => {
    const facts = (text: string, prefix: number) => subnetFacts({ ip: parseIp(text)!, prefix });
    expect(correct("ipv4-hosts-27")).toBe(String(facts("0.0.0.0", 27).hosts));
    expect(correct("ipv4-mascara-20")).toBe(formatIp(facts("0.0.0.0", 20).mask));
    expect(correct("ipv4-red-21")).toBe(formatIp(facts("172.16.45.200", 21).network));
    expect(correct("ipv4-broadcast-26")).toBe(formatIp(facts("192.168.5.77", 26).broadcast));
    expect(correct("ipv4-wildcard")).toBe(formatIp(facts("0.0.0.0", 27).wildcard));
    expect(facts("0.0.0.0", 23).hosts).toBeGreaterThanOrEqual(500);
    expect(facts("0.0.0.0", 24).hosts).toBeLessThan(500);
    expect(correct("ipv6-abreviatura")).toBe(compressIpv6(parseIpv6Address("2001:0db8:0000:0000:0000:0000:0000:0001")!));
    for (const wrong of ["2001:db8:::1", "2001:db8:0:0:1", "2001:db8::0::1"]) expect(parseIpv6Address(wrong), wrong).toBeNull();
    const net = (text: string) => formatIp(facts(text, 25).network);
    expect(net("192.168.1.100")).not.toBe(net("192.168.1.130"));
  });
});

describe("question bank logic", () => {
  it("shuffles options the same way every time and keeps track of the right one", () => {
    for (const question of allQuestions) {
      const a = displayOptions(question);
      expect(displayOptions(question)).toEqual(a);
      expect(a.options[a.correct]).toBe(question.options[0]);
      expect([...a.options].sort()).toEqual([...question.options].sort());
    }
    // The right answer is not always in the same place.
    const places = new Set(allQuestions.map((question) => displayOptions(question).correct));
    expect(places.size).toBe(4);
  });

  it("practice gives every question of a topic once, or all of them", () => {
    const random = seededRandom(1);
    expect(questionsFor("wifi", random).map((q) => q.id).sort()).toEqual(topicBySlug("wifi")!.questions.map((q) => q.id).sort());
    expect(questionsFor("todos", random)).toHaveLength(allQuestions.length);
  });

  it("a mock exam has 20 different questions, two per topic", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const exam = mockExam(seededRandom(seed));
      expect(exam).toHaveLength(MOCK_LENGTH);
      expect(new Set(exam.map((q) => q.id)).size).toBe(MOCK_LENGTH);
      for (const topic of topics) expect(exam.filter((q) => q.topic === topic.slug), topic.slug).toHaveLength(2);
    }
  });

  it("marks a mock exam overall and per topic, unanswered counting as wrong", () => {
    const result = markMock([
      { id: "a", topic: "wifi", chosen: "x", correct: "x" },
      { id: "b", topic: "wifi", chosen: "y", correct: "x" },
      { id: "c", topic: "ipv6", chosen: null, correct: "x" },
    ]);
    expect(result.right).toBe(1);
    expect(result.total).toBe(3);
    expect(result.byTopic.get("wifi")).toEqual({ right: 1, total: 2 });
    expect(result.byTopic.get("ipv6")).toEqual({ right: 0, total: 1 });
  });
});
