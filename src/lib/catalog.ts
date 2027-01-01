import type { Exam } from "./types.ts";

export type University = { id: string; name: string; shortName: string; logo?: string };

// The first four are the recommendations shown before anything is typed.
export const UNIVERSITIES: University[] = [
  { id: "snu", name: "서울대학교", shortName: "서울대" },
  { id: "yonsei", name: "연세대학교", shortName: "연세대" },
  { id: "korea", name: "고려대학교", shortName: "고려대", logo: "/img/img_univ_korea.png" },
  { id: "gachon", name: "가천대학교", shortName: "가천대" },
  { id: "korea-sejong", name: "고려대학교 세종캠퍼스", shortName: "고려대 세종" },
  { id: "konkuk", name: "건국대학교", shortName: "건국대" },
  { id: "kyunghee", name: "경희대학교", shortName: "경희대" },
  { id: "kwangwoon", name: "광운대학교", shortName: "광운대" },
  { id: "kookmin", name: "국민대학교", shortName: "국민대" },
  { id: "dankook", name: "단국대학교", shortName: "단국대" },
  { id: "dongguk", name: "동국대학교", shortName: "동국대" },
  { id: "myongji", name: "명지대학교", shortName: "명지대" },
  { id: "sogang", name: "서강대학교", shortName: "서강대" },
  { id: "uos", name: "서울시립대학교", shortName: "서울시립대" },
  { id: "skku", name: "성균관대학교", shortName: "성균관대" },
  { id: "sejong", name: "세종대학교", shortName: "세종대" },
  { id: "sookmyung", name: "숙명여자대학교", shortName: "숙명여대" },
  { id: "soongsil", name: "숭실대학교", shortName: "숭실대" },
  { id: "ajou", name: "아주대학교", shortName: "아주대" },
  { id: "ewha", name: "이화여자대학교", shortName: "이화여대" },
  { id: "inha", name: "인하대학교", shortName: "인하대" },
  { id: "cau", name: "중앙대학교", shortName: "중앙대" },
  { id: "hufs", name: "한국외국어대학교", shortName: "한국외대" },
  { id: "hansung", name: "한성대학교", shortName: "한성대" },
  { id: "hanyang", name: "한양대학교", shortName: "한양대" },
  { id: "hongik", name: "홍익대학교", shortName: "홍익대" },
];

const SAMPLE_SECTIONS: Exam["sections"] = {
  vocabulary: [1, 8],
  grammar: [9, 16],
  logic: [17, 21],
  reading: [22, 33],
};

// SAMPLE DATA from the design file. Replace year, paper, questionCount and sections
// with values checked against the real paper before showing them as facts.
export const EXAMS: Exam[] = ([
  [2026, "일반편입", "영어 A형", "a"],
  [2026, "학사편입", "영어 B형", "b"],
  [2025, "일반편입", "영어 A형", "a"],
  [2025, "학사편입", "영어 B형", "b"],
] as const).map(([year, admission, paper, code]) => ({
  id: `korea-${year}-${code}`,
  universityId: "korea",
  year,
  admission,
  paper,
  questionCount: 33,
  sections: SAMPLE_SECTIONS,
}));

export const ADMISSIONS = ["일반편입", "학사편입"] as const;
export const YEARS = [2027, 2026, 2025] as const;

export const findUniversity = (id: string) => UNIVERSITIES.find((u) => u.id === id);
export const findExam = (id: string) => EXAMS.find((e) => e.id === id);

export function searchUniversities(text: string, limit = 4) {
  const query = text.trim();
  return UNIVERSITIES.filter((u) => u.name.includes(query) || u.shortName.includes(query)).slice(0, limit);
}

/** The university the typed text means: an exact name, or the only one that matches. */
export function resolveUniversity(text: string) {
  const name = text.trim();
  if (!name) return undefined;
  const matches = searchUniversities(name, 2);
  return UNIVERSITIES.find((u) => u.name === name || u.shortName === name) ?? (matches.length === 1 ? matches[0] : undefined);
}
