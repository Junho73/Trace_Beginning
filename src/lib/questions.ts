import { readFileSync } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "./data-dir.ts";
import { SUBJECTS, type Question } from "./types.ts";

// The questions are documents we wrote, so they live in the data folder of the server and never in this public repository.
// questions.json is `Question[]`. choices[0] is the correct one; the order is shuffled whenever a set is made.
// It is read on every call, so a corrected file works without a restart.

/** Enough for any school mix (up to 10 of one subject) and a 5-question drill. */
const MIN_PER_SUBJECT = 10;

export function isValidBank(bank: unknown): bank is Question[] {
  const text = (value: unknown) => typeof value === "string" && value !== "";
  return (
    Array.isArray(bank) &&
    new Set(bank.map((q) => q?.id)).size === bank.length &&
    bank.every((q) =>
      [q?.id, q?.instruction, q?.prompt, q?.explanation].every(text) &&
      (q.passage === undefined || text(q.passage)) &&
      q.answer === 0 && Array.isArray(q.choices) && q.choices.length === 4 && q.choices.every(text) && new Set(q.choices).size === 4) &&
    SUBJECTS.every((s) => bank.filter((q) => q.subject === s).length >= MIN_PER_SUBJECT)
  );
}

/** undefined when there is no usable bank: practice sets cannot be made then. */
export function questionBank(): Question[] | undefined {
  try {
    const bank: unknown = JSON.parse(readFileSync(path.join(DATA_DIR, "questions.json"), "utf8"));
    if (isValidBank(bank)) return bank;
    console.error("questions.json is not a valid question bank");
  } catch (error) {
    console.error("questions.json cannot be read", error);
  }
  return undefined;
}
