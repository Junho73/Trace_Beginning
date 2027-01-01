export const SUBJECTS = ["vocabulary", "grammar", "logic", "reading"] as const;
export type Subject = (typeof SUBJECTS)[number];

export const SUBJECT_LABEL: Record<Subject, string> = {
  vocabulary: "어휘",
  grammar: "문법",
  logic: "논리",
  reading: "독해",
};

export type Exam = {
  id: string;
  universityId: string;
  year: number;
  /** "구분 없음" when the official post has one paper for both. */
  admission: "일반편입" | "학사편입" | "구분 없음";
  paper: string;
  /** Number printed on the first question, when it is not 1. */
  first?: number;
  choiceCount: 4 | 5;
  /** One letter per question, in order: V 어휘, G 문법, L 논리, R 독해, - left out. Its length is the question count. */
  subjects: string;
  /** The admissions-office post that publishes the paper. We link to it and never store the paper. */
  officialUrl: string;
  lectureUrl?: string;
};

/** One digit per question: an option number from 1, or 0 while the answer is not confirmed (left out of grading). */
export type AnswerKey = { source: "official" | "trace"; answers: string };

export const KEY_SOURCE: Record<AnswerKey["source"], string> = {
  official: "대학 공식 정답",
  trace: "TRACE 자체 풀이",
};

export type Question = {
  id: string;
  subject: Subject;
  instruction: string;
  passage?: string;
  /** `*word*` is rendered underlined. */
  prompt: string;
  choices: string[];
  /** Index into `choices`. */
  answer: number;
  explanation: string;
};

/** What the solver sees: never includes the answer or the explanation. */
export type OpenQuestion = Omit<Question, "answer" | "explanation">;

/** Index of the fifth option, "모르겠어요". Counts as answered, graded as wrong. */
export const DONT_KNOW = 4;

export type PracticeKind = "university" | "subject";

export function isSubject(value: unknown): value is Subject {
  return SUBJECTS.includes(value as Subject);
}
