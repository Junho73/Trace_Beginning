import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMS, resolveUniversity } from "./catalog.ts";
import { QUESTION_BANK } from "./questions.ts";
import { analyzeExam, checkMarks, gradePractice, subjectMix } from "./score.ts";
import { DONT_KNOW, SUBJECTS, type Question } from "./types.ts";

const exam = EXAMS[0];

test("analysis counts correct answers and finds the weakest subject", () => {
  const result = analyzeExam(exam, [1, 2, 9, 17, 18, 19], [20, 33]);
  assert.deepEqual([result.correct, result.wrong, result.unsolved, result.score], [25, 6, 2, 76]);
  assert.deepEqual(result.subjects.map((s) => s.rate), [75, 88, 20, 92]);
  assert.equal(result.weakest, "logic");
});

test("a perfect paper has no weakest subject", () => {
  const result = analyzeExam(exam, [], []);
  assert.equal(result.score, 100);
  assert.equal(result.weakest, null);
});

test("invalid marks are rejected", () => {
  assert.equal(checkMarks(33, [1, 33], [2]), null);
  for (const [wrong, unsolved] of [[[0], []], [[34], []], [[1.5], []], [["1"], []], [[1], [1]], [[2, 2], []], [null, []]]) {
    assert.ok(checkMarks(33, wrong, unsolved), JSON.stringify([wrong, unsolved]));
  }
});

test("subject mix always adds up", () => {
  assert.deepEqual(subjectMix(exam.sections, 10), { vocabulary: 2, grammar: 2, logic: 2, reading: 4 });
  const even = subjectMix(undefined, 10);
  assert.equal(Object.values(even).reduce((a, b) => a + b), 10);
});

test("'모르겠어요' is graded as wrong", () => {
  const q: Question = { ...QUESTION_BANK[0], answer: 2 };
  const result = gradePractice([q, q, q], [2, 0, DONT_KNOW]);
  assert.equal(result.correct, 1);
  assert.equal(result.total, 3);
});

test("question bank is well formed", () => {
  assert.equal(new Set(QUESTION_BANK.map((q) => q.id)).size, QUESTION_BANK.length);
  for (const q of QUESTION_BANK) {
    assert.equal(new Set(q.choices).size, 4, q.id);
    assert.ok(q.explanation && q.instruction && q.prompt, q.id);
  }
  // Enough for any school mix (up to 10 of one subject) and a 5-question drill.
  for (const s of SUBJECTS) assert.ok(QUESTION_BANK.filter((q) => q.subject === s).length >= 10, s);
});

test("typed text resolves to one university or none", () => {
  assert.equal(resolveUniversity(" 고려대 ")?.id, "korea");
  assert.equal(resolveUniversity("세종캠")?.id, "korea-sejong");
  for (const text of ["", "대학교", "고려대학원"]) assert.equal(resolveUniversity(text), undefined);
});
