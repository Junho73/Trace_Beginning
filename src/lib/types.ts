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
  admission: "일반편입" | "학사편입";
  paper: string;
  questionCount: number;
  /** Inclusive question-number range of each subject. */
  sections: Record<Subject, [from: number, to: number]>;
  lectureUrl?: string;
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
