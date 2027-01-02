import { QUESTION_TYPES, SUBJECTS, type Exam, type Question, type Subject } from "./types.ts";

const LETTER: Record<Subject, string> = { vocabulary: "V", grammar: "G", logic: "L", reading: "R" };

/** The printed number of every question. */
export const questionNumbers = ({ subjects, first = 1 }: Pick<Exam, "subjects" | "first">) =>
  [...subjects].map((_, i) => first + i);

/** How many options the question at this position has. */
export const choicesAt = ({ choiceCount, bank, first = 1 }: Pick<Exam, "choiceCount" | "bank" | "first">, index: number) =>
  bank && first + index >= bank.from ? bank.size : choiceCount;

/** The confirmed option number at this position, or 0. */
export const keyAt = (answers: string, index: number) => parseInt(answers[index], 36);

export const subjectAt = (subjects: string, index: number) => SUBJECTS.find((s) => LETTER[s] === subjects[index])!;

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

/** Takes the questions without a confirmed answer out of the analysis. */
export const gradedOnly = <T extends Pick<Exam, "subjects">>(exam: T, key: string): T => ({
  ...exam,
  subjects: [...exam.subjects].map((letter, i) => (key[i] === "0" ? "-" : letter)).join(""),
});

/** Points per question are not stored, so the score is the share of correct answers. */
export function analyzeExam(exam: Pick<Exam, "subjects" | "first">, wrong: number[], unsolved: number[]) {
  const all = questionNumbers(exam);
  const numbers = all.filter((_, i) => exam.subjects[i] !== "-");
  const subjects = SUBJECTS.map((subject) => {
    const own = new Set(all.filter((_, i) => subjectAt(exam.subjects, i) === subject));
    const [missed, blank] = [wrong, unsolved].map((list) => list.filter((n) => own.has(n)).length);
    const correct = own.size - missed - blank;
    return {
      subject, total: own.size, correct, wrong: missed, unsolved: blank,
      rate: percent(correct, own.size), wrongRate: percent(missed, own.size),
    };
  }).filter((s) => s.total > 0);
  const lowest = subjects.reduce((a, b) => (b.correct / b.total < a.correct / a.total ? b : a));
  const correct = numbers.length - wrong.length - unsolved.length;
  return {
    score: percent(correct, numbers.length),
    total: numbers.length,
    correct,
    wrong: wrong.length,
    unsolved: unsolved.length,
    subjects,
    /** null when nothing was missed: there is no weak subject to recommend. */
    weakest: correct < numbers.length ? lowest.subject : null,
  };
}

/** Splits the marks by question type, weakest first. Skips questions that are left out of grading. */
export function analyzeTypes(exam: Pick<Exam, "subjects" | "types" | "first">, wrong: number[], unsolved: number[]) {
  const numbers = questionNumbers(exam);
  return Object.entries(QUESTION_TYPES)
    .map(([type, { subject, label }]) => {
      const own = numbers.filter((_, i) => exam.types[i] === type && exam.subjects[i] !== "-");
      const missed = own.filter((n) => wrong.includes(n));
      const blank = own.filter((n) => unsolved.includes(n));
      const correct = own.length - missed.length - blank.length;
      return { type, subject, label, total: own.length, correct, missed, blank, rate: percent(correct, own.length) };
    })
    .filter((t) => t.total > 0)
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total);
}

/** Returns an error message, or null when the marks are valid for the exam. */
export function checkMarks(exam: Pick<Exam, "subjects" | "first">, wrong: unknown, unsolved: unknown): string | null {
  if (!Array.isArray(wrong) || !Array.isArray(unsolved)) return "wrong and unsolved must be arrays";
  const all = [...wrong, ...unsolved];
  const numbers = new Set<unknown>(questionNumbers(exam));
  if (!all.every((n) => numbers.has(n))) return "question number out of range";
  if (new Set(all).size !== all.length) return "a question can be marked only once";
  return null;
}

/** `answers` has one option number per question, 0 for a question left blank. */
export function checkAnswers(exam: Pick<Exam, "subjects" | "choiceCount" | "bank" | "first">, answers: unknown): string | null {
  const valid =
    Array.isArray(answers) &&
    answers.length === exam.subjects.length &&
    answers.every((a, i) => Number.isInteger(a) && a >= 0 && a <= choicesAt(exam, i));
  return valid ? null : "every question needs an option number, or 0 when left blank";
}

export function gradeExam(exam: Pick<Exam, "subjects" | "first">, answers: number[], key: string) {
  const numbers = questionNumbers(exam);
  return {
    wrong: numbers.filter((_, i) => key[i] !== "0" && answers[i] && answers[i] !== keyAt(key, i)),
    unsolved: numbers.filter((_, i) => key[i] !== "0" && !answers[i]),
  };
}

/** Splits `total` questions by subject in the same proportion as the exam (largest remainder). */
export function subjectMix(subjects: string | undefined, total: number): Record<Subject, number> {
  const sizes = SUBJECTS.map((s) => (subjects ? subjects.split(LETTER[s]).length - 1 : 1));
  const sum = sizes.reduce((a, b) => a + b, 0);
  const exact = sizes.map((n) => (n / sum) * total);
  const counts = exact.map(Math.floor);
  const order = exact.map((n, i) => [n - counts[i], i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const left = total - counts.reduce((a, b) => a + b, 0);
  for (let i = 0; i < left; i++) counts[order[i][1]]++;
  return Object.fromEntries(SUBJECTS.map((s, i) => [s, counts[i]])) as Record<Subject, number>;
}

export function gradePractice(questions: Question[], answers: number[]) {
  const rows = questions.map((q, i) => ({ ...q, picked: answers[i], correct: answers[i] === q.answer }));
  const subjects = SUBJECTS.map((subject) => {
    const own = rows.filter((r) => r.subject === subject);
    return { subject, correct: own.filter((r) => r.correct).length, total: own.length };
  }).filter((s) => s.total > 0);
  return { rows, subjects, correct: rows.filter((r) => r.correct).length, total: rows.length };
}
