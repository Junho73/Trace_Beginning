import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { SUBJECTS, type Question } from "./types.ts";

process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), "trace-"));
const { isValidBank } = await import("./questions.ts");
const { createPractice, getPractice } = await import("./store.ts");

const bank: Question[] = SUBJECTS.flatMap((subject) =>
  Array.from({ length: 10 }, (_, i) => ({ id: `${subject}${i}`, subject, instruction: "i", prompt: "p", choices: ["right", "b", "c", "d"], answer: 0, explanation: "e" })),
);
const save = (text: string) => writeFileSync(path.join(process.env.DATA_DIR!, "questions.json"), text);

test("practice sets are made from the data folder, and only from a usable file", () => {
  assert.equal(createPractice("subject", "logic"), undefined);
  for (const broken of ["{", "null", "[null]"]) {
    save(broken);
    assert.equal(createPractice("subject", "logic"), undefined, broken);
  }
  save(JSON.stringify(bank));
  const drill = getPractice(createPractice("subject", "logic")!)!.questions;
  assert.deepEqual([drill.length, new Set(drill.map((q) => q.id)).size], [5, 5]);
  const school = getPractice(createPractice("university", "dankook")!)!.questions;
  assert.equal(school.length, 10);
  for (const q of [...drill, ...school]) assert.equal(q.choices[q.answer], "right");
});

test("a malformed bank is rejected", () => {
  assert.ok(isValidBank(bank));
  const [first, ...rest] = bank;
  for (const bad of [rest, [...bank, first], [{ ...first, choices: ["a", "a", "b", "c"] }, ...rest], [{ ...first, explanation: "" }, ...rest], [{ ...first, answer: 1 }, ...rest]]) {
    assert.ok(!isValidBank(bad));
  }
});
