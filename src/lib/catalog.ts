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

// One paper per university: the most recent English one its admissions office has published.
// Checked against the official post and the paper itself on 2027-01-02.
export const EXAMS: Exam[] = [
  {
    id: "dankook-2026", universityId: "dankook", year: 2026, admission: "구분 없음", paper: "인문계열·체육교육과 영어 A형", choiceCount: 4,
    subjects: "VVVVVVVVVVGGGGGGGGGGRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://ipsi.dankook.ac.kr/jukjeon/doumi/ex_list.html?bbsid=juk_issue&ctg_cd=05&page=1&mode=view&bltn_seq=51005",
  },
  {
    id: "konkuk-2026", universityId: "konkuk", year: 2026, admission: "구분 없음", paper: "인문·예체능계 영어 A형", choiceCount: 5,
    subjects: "VVVVVLLLLLLLLLLLLLLLGGGGRRRRRRRRRRRRRRRR",
    officialUrl: "https://admission.konkuk.ac.kr/nctgrBbs/admission/12/6287/1205039/artclView.do",
  },
  {
    id: "kyunghee-2026", universityId: "kyunghee", year: 2026, admission: "구분 없음", paper: "인문·체육계열 영어", choiceCount: 5,
    subjects: "VVVVVVVLLLLLLLRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://iphak.khu.ac.kr/detail.do?menuurl=OLHcDjf5y8irJ9Yv2xNqow%3D%3D&board_seq=17130&pageNo=1&categoryid=30&userpwd=",
  },
  {
    id: "kwangwoon-2026", universityId: "kwangwoon", year: 2026, admission: "구분 없음", paper: "1교시 영어 A형", choiceCount: 5,
    subjects: "LLLLLLLLLLGGGGGGGGGGGRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://iphak.kw.ac.kr/help/resources_view.php?bn=44559&m_type=PYEONIP&nPage=1&f=&s=",
  },
  {
    id: "dongguk-2026", universityId: "dongguk", year: 2026, admission: "구분 없음", paper: "인문계열 영어 A형", choiceCount: 5,
    subjects: "VVVVGGGGLLLLLLLLRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://ipsi.dongguk.edu/admission/html/transfer/dataView.asp?BOARD_IDX=37030",
  },
  {
    id: "myongji-2026", universityId: "myongji", year: 2026, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    subjects: "VVVLLGGGGGLLLLLRRRRRRRRRRRRRRR",
    officialUrl: "https://iphak.mju.ac.kr/pages/?p=28&b=B_1_3&bn=30790&m=read&nPage=1&cate=%ED%8E%B8%EC%9E%85%ED%95%99&f=ALL&s=",
  },
  {
    id: "uos-2026", universityId: "uos", year: 2026, admission: "구분 없음", paper: "영어", choiceCount: 4,
    subjects: "VVVLLGRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://admission.uos.ac.kr/admissionNew/freeBoard/view.do?list_id=ME1&seq=399&menuid=2002003003000000000&sort=2",
  },
  {
    id: "sejong-2026", universityId: "sejong", year: 2026, admission: "구분 없음", paper: "인문계 영어 A형", choiceCount: 4,
    subjects: "LLLLLLLLLLVVVVVGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGRRRRRRRRRRRRRRR",
    officialUrl: "https://ipsi.sejong.ac.kr/ipsi/assistant/exam-questions.do?mode=view&articleNo=2723",
  },
  {
    id: "sookmyung-2026", universityId: "sookmyung", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 5,
    subjects: "VVVVGGGGGGGGLLLLRRRRRRRRRRRRRRRRR",
    officialUrl: "https://admission.sookmyung.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=54057",
  },
  {
    id: "soongsil-2026", universityId: "soongsil", year: 2026, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    subjects: "GGLLLLVVVVRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://admission.ssu.ac.kr/board/exam_view.asp?number=134&flag2=3&page_no=1_4_5",
  },
  {
    id: "ajou-2026", universityId: "ajou", year: 2026, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    subjects: "LLLLLGGGGGGGGGRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://www.iajou.ac.kr/pasttest/view.php?bn=78458&m_type=PYEONIP",
  },
  {
    id: "inha-2026", universityId: "inha", year: 2026, admission: "구분 없음", paper: "인문(예체능)계열 영어", choiceCount: 5,
    subjects: "RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://admission.inha.ac.kr/cms/FR_BBS_CON/BoardView.do?MENU_ID=230&SITE_NO=2&BOARD_SEQ=2&BBS_SEQ=205",
  },
  {
    id: "cau-2026", universityId: "cau", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    subjects: "VVVVVVVRRGGGLLLLLLLLLLLLLLRRRRRRRRRRRRRR",
    officialUrl: "https://admission.cau.ac.kr/detail.do?menuurl=N8k61QHZh8h%2bjzuIpvU9og%3d%3d&board_seq=3224&categoryid=15&pageNo=1",
  },
  {
    id: "hufs-2026", universityId: "hufs", year: 2026, admission: "구분 없음", paper: "T1-1 영어 A형", choiceCount: 4,
    subjects: "LLLLVVVVVVVVVRRGGGGGGRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://adms.hufs.ac.kr/cms/FrBbsCon/BoardView.do?MENU_ID=640&SITE_NO=2&BOARD_SEQ=1&BBS_SEQ=20709",
  },
  {
    id: "hansung-2026", universityId: "hansung", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    subjects: "RRRRRLLLLLLLLLLRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://enter.hansung.ac.kr/?m1=menu08&m2=board_detail&id=231747&name=sub03&board=entrance_data%2Fdownload",
  },
  {
    id: "hanyang-2026", universityId: "hanyang", year: 2026, admission: "구분 없음", paper: "인문 영어 A형 (서울)", first: 2, choiceCount: 5,
    subjects: "VVVVLLLGRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    officialUrl: "https://go.hanyang.ac.kr/web/pds/pds_view.do?bn=20580&m_type=PYEONIP",
  },
  {
    id: "hongik-2026", universityId: "hongik", year: 2026, admission: "구분 없음", paper: "인문 영어 A형 (서울)", choiceCount: 4,
    subjects: "VVVVVVVVVVGGGGGGGGLLLLLLLLLLRRRRRRRRRRRR",
    officialUrl: "https://www.hongik.ac.kr/kr/admission/previous-question-transfer.do?mode=view&articleNo=151421",
  },
];

export const ADMISSIONS = ["일반편입", "학사편입"] as const;
export const YEARS = [...new Set(EXAMS.map((e) => e.year))].sort((a, b) => b - a);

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
