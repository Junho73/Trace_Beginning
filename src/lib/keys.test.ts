import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { EXAMS } from "./catalog.ts";
import { checkAnswers, gradeExam } from "./score.ts";

process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), "trace-"));
const { answerKey, answerSheet, isValidKey } = await import("./keys.ts");

test("keys and sheets come from the data folder, and their absence is not an error", () => {
  const [exam, other] = EXAMS;
  assert.equal(answerKey(exam.id), undefined);
  const key = { source: "trace", answers: "1".repeat(exam.subjects.length) };
  writeFileSync(path.join(process.env.DATA_DIR!, "keys.json"), JSON.stringify({ [exam.id]: key, [other.id]: { ...key, answers: "1" } }));
  assert.deepEqual(answerKey(exam.id), key);
  assert.equal(answerKey(other.id), undefined);
  mkdirSync(path.join(process.env.DATA_DIR!, "answer-sheets"));
  writeFileSync(path.join(process.env.DATA_DIR!, "answer-sheets", `${exam.id}.pdf`), "");
  writeFileSync(path.join(process.env.DATA_DIR!, "x.pdf"), "");
  assert.ok(answerSheet(exam.id));
  for (const id of [other.id, "../x", "nope"]) assert.equal(answerSheet(id), undefined);
  for (const broken of ["{", "null", JSON.stringify({ [exam.id]: { source: "official" } })]) {
    writeFileSync(path.join(process.env.DATA_DIR!, "keys.json"), broken);
    assert.equal(answerKey(exam.id), undefined);
    assert.equal(answerSheet(exam.id), undefined);
  }
});

test("a word bank allows two-digit options", () => {
  const exam = { subjects: "VLL", choiceCount: 5 as const, bank: { from: 2, size: 20 } };
  assert.ok(isValidKey(exam, { source: "trace", answers: "5k7" }));
  for (const answers of ["65a", "5l7"]) assert.ok(!isValidKey(exam, { source: "trace", answers }), answers);
  assert.equal(checkAnswers(exam, [5, 20, 0]), null);
  assert.ok(checkAnswers(exam, [6, 1, 1]) && checkAnswers(exam, [5, 21, 1]));
  assert.deepEqual(gradeExam(exam, [5, 20, 8], "5k7"), { wrong: [3], unsolved: [] });
});

test("a malformed key is not used", () => {
  const exam = { subjects: "VVG", choiceCount: 4 as const };
  assert.ok(isValidKey(exam, { source: "trace", answers: "104" }));
  for (const [source, answers] of [["trace", "10"], ["trace", "105"], ["trace", "000"], ["official", "104"], ["other", "111"]]) {
    assert.ok(!isValidKey(exam, { source, answers } as never), source + answers);
  }
});
