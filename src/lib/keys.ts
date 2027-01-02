import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { findExam } from "./catalog.ts";
import { DATA_DIR } from "./data-dir.ts";
import { choicesAt, keyAt } from "./score.ts";
import type { AnswerKey, Exam } from "./types.ts";

// Answer keys and answer sheets are documents we share through the API. They live in the data folder of the server
// and must never be committed: this repository is public. Use this file only from server code.
// keys.json is `{ [examId]: AnswerKey }`. It is read on every call, so a corrected file works without a restart.

export function isValidKey(exam: Pick<Exam, "subjects" | "choiceCount" | "bank" | "first">, key: AnswerKey | undefined): key is AnswerKey {
  return (
    typeof key?.answers === "string" &&
    (key.source === "trace" || (key.source === "official" && !key.answers.includes("0"))) &&
    /^[0-9a-z]*[1-9a-z][0-9a-z]*$/.test(key.answers) &&
    key.answers.length === exam.subjects.length &&
    [...key.answers].every((_, i) => keyAt(key.answers, i) <= choicesAt(exam, i))
  );
}

/** undefined when there is no usable key: the exam then offers self-marking only. */
export function answerKey(examId: string): AnswerKey | undefined {
  const exam = findExam(examId);
  if (!exam) return undefined;
  try {
    const key = (JSON.parse(readFileSync(path.join(DATA_DIR, "keys.json"), "utf8")) as Record<string, AnswerKey>)[examId];
    return isValidKey(exam, key) ? key : undefined;
  } catch (error) {
    // A missing or half-written file must not take the exam pages down.
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("keys.json cannot be read", error);
    return undefined;
  }
}

/** Path of the PDF answer sheet, or undefined. Withdrawing the key also withdraws the sheet. Only ids from the catalog ever reach the file system. */
export function answerSheet(examId: string): string | undefined {
  if (!answerKey(examId)) return undefined;
  const file = path.join(DATA_DIR, "answer-sheets", `${examId}.pdf`);
  return statSync(file, { throwIfNoEntry: false })?.isFile() ? file : undefined;
}
