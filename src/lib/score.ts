import { SUBJECTS, type Exam, type Question, type Subject } from "./types.ts";

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

/** Points per question are not published, so the score is the share of correct answers. */
export function analyzeExam(exam: Pick<Exam, "questionCount" | "sections">, wrong: number[], unsolved: number[]) {
  const missed = new Set([...wrong, ...unsolved]);
  const correct = exam.questionCount - missed.size;
  const subjects = SUBJECTS.map((subject) => {
    const [from, to] = exam.sections[subject];
    const total = to - from + 1;
    const lost = [...missed].filter((n) => n >= from && n <= to).length;
    return { subject, rate: percent(total - lost, total) };
  });
  const lowest = subjects.reduce((a, b) => (b.rate < a.rate ? b : a));
  return {
    score: percent(correct, exam.questionCount),
    correct,
    wrong: wrong.length,
    unsolved: unsolved.length,
    subjects,
    /** null when nothing was missed: there is no weak subject to recommend. */
    weakest: missed.size ? lowest.subject : null,
  };
}

/** Returns an error message, or null when the marks are valid for the exam. */
export function checkMarks(questionCount: number, wrong: unknown, unsolved: unknown): string | null {
  if (!Array.isArray(wrong) || !Array.isArray(unsolved)) return "wrong and unsolved must be arrays";
  const all = [...wrong, ...unsolved];
  if (!all.every((n) => Number.isInteger(n) && n >= 1 && n <= questionCount)) return "question number out of range";
  if (new Set(all).size !== all.length) return "a question can be marked only once";
  return null;
}

/** Splits `total` questions by subject in the same proportion as the exam (largest remainder). */
export function subjectMix(sections: Exam["sections"] | undefined, total: number): Record<Subject, number> {
  const sizes = SUBJECTS.map((s) => (sections ? sections[s][1] - sections[s][0] + 1 : 1));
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
