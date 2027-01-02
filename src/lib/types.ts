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
  /** Questions from this number to the last one share a word bank of `size` options. */
  bank?: { from: number; size: number };
  /** One letter per question, in order: V 어휘, G 문법, L 논리, R 독해, - left out. Its length is the question count. */
  subjects: string;
  /** One QUESTION_TYPES letter per question, in the same order. */
  types: string;
  /** The admissions-office post that publishes the paper. Left out when we could not find one. We never store the paper. */
  officialUrl?: string;
  lectureUrl?: string;
};

/** What a question asks for, finer than its subject. */
export const QUESTION_TYPES: Record<string, { subject: Subject; label: string }> = {
  a: { subject: "vocabulary", label: "동의어" },
  b: { subject: "vocabulary", label: "반의어·어휘 쓰임" },
  c: { subject: "grammar", label: "어법 오류 찾기" },
  d: { subject: "grammar", label: "알맞은 어법 고르기" },
  e: { subject: "logic", label: "빈칸 하나" },
  f: { subject: "logic", label: "빈칸 둘 이상" },
  g: { subject: "reading", label: "주제·제목·요지" },
  h: { subject: "reading", label: "내용 일치·세부 정보" },
  i: { subject: "reading", label: "추론·태도·어조" },
  j: { subject: "reading", label: "지문 빈칸" },
  k: { subject: "reading", label: "순서·삽입·흐름" },
  l: { subject: "reading", label: "지문 속 어휘·지칭" },
  m: { subject: "reading", label: "대화·생활영어" },
};

/** One base-36 digit per question: an option number from 1 (a = 10, k = 20), or 0 while the answer is not confirmed (left out of grading). */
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
