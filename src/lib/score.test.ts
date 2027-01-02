import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMS, findUniversity, resolveUniversity } from "./catalog.ts";
import { QUESTION_BANK } from "./questions.ts";
import { analyzeExam, analyzeTypes, checkAnswers, checkMarks, gradeExam, gradedOnly, gradePractice, subjectMix } from "./score.ts";
import { DONT_KNOW, SUBJECTS, type Question } from "./types.ts";

// 어휘 1~8, 문법 9~16, 논리 17~21, 독해 22~33
const exam = { subjects: "V".repeat(8) + "G".repeat(8) + "L".repeat(5) + "R".repeat(12), choiceCount: 4 as const };

test("analysis counts correct answers and finds the weakest subject", () => {
  const result = analyzeExam(exam, [1, 2, 9, 17, 18, 19], [20, 33]);
  assert.deepEqual([result.correct, result.wrong, result.unsolved, result.score], [25, 6, 2, 76]);
  assert.deepEqual(result.subjects.map((s) => s.rate), [75, 88, 20, 92]);
  assert.deepEqual(result.subjects[2], { subject: "logic", total: 5, correct: 1, wrong: 3, unsolved: 1, rate: 20, wrongRate: 60 });
  assert.equal(result.weakest, "logic");
});

test("a perfect paper has no weakest subject", () => {
  const result = analyzeExam(exam, [], []);
  assert.equal(result.score, 100);
  assert.equal(result.weakest, null);
});

test("the weakest subject is chosen before rounding", () => {
  // 어휘 2/15 = 13.3%, 문법 1/8 = 12.5%: both are shown as 13%.
  const wrong = Array.from({ length: 23 }, (_, i) => i + 1).filter((n) => ![1, 2, 16].includes(n));
  assert.equal(analyzeExam({ subjects: "V".repeat(15) + "G".repeat(8) }, wrong, []).weakest, "grammar");
});

test("subjects can be mixed, missing, or start at a later number", () => {
  const result = analyzeExam({ subjects: "VRVR", first: 2 }, [4], [5]);
  assert.deepEqual(result.subjects.map((s) => [s.subject, s.rate]), [["vocabulary", 50], ["reading", 50]]);
});

test("types are listed weakest first, without ungraded questions", () => {
  const paper = { types: "aaceg", subjects: "VVG-R", first: 2 };
  const types = analyzeTypes(paper, [4], [3]);
  assert.deepEqual(types.map((t) => [t.type, t.correct, t.total, t.rate]), [["c", 0, 1, 0], ["a", 1, 2, 50], ["g", 1, 1, 100]]);
  assert.deepEqual([types[0].missed, types[1].blank], [[4], [3]]);
});

test("invalid marks are rejected", () => {
  assert.equal(checkMarks(exam, [1, 33], [2]), null);
  for (const [wrong, unsolved] of [[[0], []], [[34], []], [[1.5], []], [["1"], []], [[1], [1]], [[2, 2], []], [null, []]]) {
    assert.ok(checkMarks(exam, wrong, unsolved), JSON.stringify([wrong, unsolved]));
  }
  assert.ok(checkMarks({ subjects: "VV", first: 2 }, [1], []));
});

test("answers are graded, and questions without a confirmed answer are left out", () => {
  const paper = { subjects: "VVGR", first: 2, choiceCount: 4 as const };
  assert.equal(checkAnswers(paper, [1, 0, 4, 2]), null);
  for (const bad of [[1, 2, 3], [1, 2, 3, 5], [1, 2, 3, -1], [1, 2, 3, "4"], null]) assert.ok(checkAnswers(paper, bad), JSON.stringify(bad));
  const key = "1203";
  const marks = gradeExam(paper, [1, 0, 4, 2], key);
  assert.deepEqual(marks, { wrong: [5], unsolved: [3] });
  const result = analyzeExam(gradedOnly(paper, key), marks.wrong, marks.unsolved);
  assert.deepEqual([result.total, result.correct], [3, 1]);
  assert.deepEqual(result.subjects.map((s) => s.subject), ["vocabulary", "reading"]);
});

test("every listed exam is well formed", () => {
  assert.equal(new Set(EXAMS.map((e) => e.id)).size, EXAMS.length);
  for (const e of EXAMS) {
    assert.ok(findUniversity(e.universityId), e.id);
    assert.match(e.subjects, /^[VGLR]+$/, e.id);
    assert.match(e.types, /^[a-m]+$/, e.id);
    assert.equal(e.types.length, e.subjects.length, e.id);
    if (e.officialUrl) assert.match(new URL(e.officialUrl).hostname, /\.(ac\.kr|edu)$/, e.id);
  }
});

test("subject mix always adds up", () => {
  assert.deepEqual(subjectMix(exam.subjects, 10), { vocabulary: 2, grammar: 2, logic: 2, reading: 4 });
  for (const subjects of [undefined, ...EXAMS.map((e) => e.subjects)]) {
    const mix = subjectMix(subjects, 10);
    assert.equal(Object.values(mix).reduce((a, b) => a + b), 10);
    for (const s of SUBJECTS) assert.ok(mix[s] <= QUESTION_BANK.filter((q) => q.subject === s).length);
  }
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
