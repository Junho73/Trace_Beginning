import { randomInt, randomUUID } from "node:crypto";
import { EXAMS } from "./catalog.ts";
import { db } from "./db.ts";
import { questionBank } from "./questions.ts";
import { subjectMix } from "./score.ts";
import { SUBJECTS, type AnswerKey, type OpenQuestion, type PracticeKind, type Question, type Subject } from "./types.ts";

type Marks = { wrong: number[]; unsolved: number[] };

/** The key is stored with the result, so a corrected key never changes what was graded earlier. */
export function createAnalysis(examId: string, { wrong, unsolved }: Marks, graded?: { answers: number[]; key: AnswerKey }) {
  const id = randomUUID();
  db()
    .prepare("INSERT INTO analyses (id, exam_id, wrong, unsolved, graded) VALUES (?, ?, ?, ?, ?)")
    .run(id, examId, JSON.stringify(wrong), JSON.stringify(unsolved), graded ? JSON.stringify(graded) : null);
  return id;
}

export function getAnalysis(id: string) {
  const row = db().prepare("SELECT * FROM analyses WHERE id = ?").get(id);
  if (!row) return null;
  return {
    examId: row.exam_id as string,
    wrong: JSON.parse(row.wrong as string) as number[],
    unsolved: JSON.parse(row.unsolved as string) as number[],
    graded: row.graded ? (JSON.parse(row.graded as string) as { answers: number[]; key: AnswerKey }) : null,
  };
}

function shuffle<T>(items: T[]) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function pick(bank: Question[], subject: Subject, count: number): Question[] {
  return shuffle(bank.filter((q) => q.subject === subject))
    .slice(0, count)
    .map(({ choices, ...q }) => {
      const mixed = shuffle(choices);
      return { ...q, choices: mixed, answer: mixed.indexOf(choices[0]) };
    });
}

/** The questions are stored with the set, so later edits to the bank never change a graded result. undefined when there is no usable bank. */
export function createPractice(kind: PracticeKind, target: string) {
  const bank = questionBank();
  if (!bank) return undefined;
  let questions: Question[];
  if (kind === "subject") {
    questions = pick(bank, target as Subject, 5);
  } else {
    const mix = subjectMix(EXAMS.find((e) => e.universityId === target)?.subjects, 10);
    questions = SUBJECTS.flatMap((s) => pick(bank, s, mix[s]));
  }
  const id = randomUUID();
  db()
    .prepare("INSERT INTO practices (id, kind, target, questions) VALUES (?, ?, ?, ?)")
    .run(id, kind, target, JSON.stringify(questions));
  return id;
}

export function getPractice(id: string) {
  const row = db().prepare("SELECT * FROM practices WHERE id = ?").get(id);
  if (!row) return null;
  return {
    id,
    kind: row.kind as PracticeKind,
    target: row.target as string,
    questions: JSON.parse(row.questions as string) as Question[],
    answers: row.answers ? (JSON.parse(row.answers as string) as number[]) : null,
  };
}

export function hideAnswers(questions: Question[]): OpenQuestion[] {
  return questions.map(({ id, subject, instruction, passage, prompt, choices }) => ({
    id, subject, instruction, passage, prompt, choices,
  }));
}

/** Only the first submission counts: sending it again after a lost response changes nothing. */
export function submitPractice(id: string, answers: number[]) {
  db()
    .prepare("UPDATE practices SET answers = ?, submitted_at = CURRENT_TIMESTAMP WHERE id = ? AND submitted_at IS NULL")
    .run(JSON.stringify(answers), id);
}
