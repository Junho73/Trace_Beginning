import { QUESTION_TYPES, type Exam } from "./types.ts";

export type University = { id: string; name: string; shortName: string; logo?: string };

// The first four are the recommendations shown before anything is typed.
export const UNIVERSITIES: University[] = [
  { id: "snu", name: "서울대학교", shortName: "서울대" },
  { id: "yonsei", name: "연세대학교", shortName: "연세대" },
  { id: "korea", name: "고려대학교", shortName: "고려대", logo: "/img/img_univ_korea.png" },
  { id: "gachon", name: "가천대학교", shortName: "가천대" },
  { id: "catholic", name: "가톨릭대학교", shortName: "가톨릭대" },
  { id: "korea-sejong", name: "고려대학교 세종캠퍼스", shortName: "고려대 세종" },
  { id: "konkuk", name: "건국대학교", shortName: "건국대" },
  { id: "kyonggi", name: "경기대학교", shortName: "경기대" },
  { id: "kyunghee", name: "경희대학교", shortName: "경희대" },
  { id: "kwangwoon", name: "광운대학교", shortName: "광운대" },
  { id: "kookmin", name: "국민대학교", shortName: "국민대" },
  { id: "dankook", name: "단국대학교", shortName: "단국대" },
  { id: "duksung", name: "덕성여자대학교", shortName: "덕성여대" },
  { id: "dongguk", name: "동국대학교", shortName: "동국대" },
  { id: "myongji", name: "명지대학교", shortName: "명지대" },
  { id: "sogang", name: "서강대학교", shortName: "서강대" },
  { id: "seoultech", name: "서울과학기술대학교", shortName: "서울과기대" },
  { id: "uos", name: "서울시립대학교", shortName: "서울시립대" },
  { id: "swu", name: "서울여자대학교", shortName: "서울여대" },
  { id: "skku", name: "성균관대학교", shortName: "성균관대" },
  { id: "sejong", name: "세종대학교", shortName: "세종대" },
  { id: "sookmyung", name: "숙명여자대학교", shortName: "숙명여대" },
  { id: "soongsil", name: "숭실대학교", shortName: "숭실대" },
  { id: "ajou", name: "아주대학교", shortName: "아주대" },
  { id: "ewha", name: "이화여자대학교", shortName: "이화여대" },
  { id: "inha", name: "인하대학교", shortName: "인하대" },
  { id: "cau", name: "중앙대학교", shortName: "중앙대" },
  { id: "hufs", name: "한국외국어대학교", shortName: "한국외대" },
  { id: "kau", name: "한국항공대학교", shortName: "한국항공대" },
  { id: "hansung", name: "한성대학교", shortName: "한성대" },
  { id: "hanyang", name: "한양대학교", shortName: "한양대" },
  { id: "hongik", name: "홍익대학교", shortName: "홍익대" },
];

// One humanities English paper per university and year, for the last four admission years.
// officialUrl is listed only after the official post was opened and checked.
const PAPERS: Omit<Exam, "subjects">[] = [
  {
    id: "gachon-2026", universityId: "gachon", year: 2026, admission: "구분 없음", paper: "영어", choiceCount: 4,
    types: "aaaaaaaacccdedeeeeeeeejigjlglhilljjlijjl",
  },
  {
    id: "gachon-2025", universityId: "gachon", year: 2025, admission: "구분 없음", paper: "영어", choiceCount: 4,
    types: "aaaaaaaacccdjejeeeeeejjlgjijjjgjjjiljiji",
  },
  {
    id: "gachon-2024", universityId: "gachon", year: 2024, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "aaaaaaaacccddeeeeeeeeehjjjljhjjjjkjjijji",
  },
  {
    id: "gachon-2023", universityId: "gachon", year: 2023, admission: "구분 없음", paper: "인문계 영어 B형", choiceCount: 4,
    types: "aaaaaaccccccedddeeeeeejjijjjllgjhjgjhlji",
  },
  {
    id: "catholic-2026", universityId: "catholic", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "eeeeedddccjjjjjjjjjjhgghigigggjlhjkhjhhh",
    officialUrl: "https://ipsi.catholic.ac.kr/detail.do?menuurl=%2bSEb%2b8ZxT2JhjxbjGeo8mw%3d%3d&board_seq=37378",
  },
  {
    id: "catholic-2025", universityId: "catholic", year: 2025, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "eeeeedddddjjjjjjjjjjhhghkhhihghkjgghghki",
    officialUrl: "https://ipsi.catholic.ac.kr/detail.do?menuurl=%2bSEb%2b8ZxT2JhjxbjGeo8mw%3d%3d&board_seq=34886",
  },
  {
    id: "catholic-2024", universityId: "catholic", year: 2024, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "eeeeedddddjjjjjjjjjjkighkgggghjgjghghljh",
    officialUrl: "https://ipsi.catholic.ac.kr/detail.do?menuurl=%2bSEb%2b8ZxT2JhjxbjGeo8mw%3d%3d&board_seq=32281",
  },
  {
    id: "catholic-2023", universityId: "catholic", year: 2023, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "eeeeedddddjjjjjjjjjjghhihgkgkhijkjjhghjh",
    officialUrl: "https://ipsi.catholic.ac.kr/detail.do?menuurl=%2bSEb%2b8ZxT2JhjxbjGeo8mw%3d%3d&board_seq=30146",
  },
  {
    id: "konkuk-2026", universityId: "konkuk", year: 2026, admission: "구분 없음", paper: "인문·예체능계 영어 A형", choiceCount: 5,
    types: "aaaaaeeeeejeeeejjjjjllllllkklghhlgglgllj",
    officialUrl: "https://admission.konkuk.ac.kr/nctgrBbs/admission/12/6287/1205039/artclView.do",
  },
  {
    id: "konkuk-2025", universityId: "konkuk", year: 2025, admission: "구분 없음", paper: "인문·예체능계 영어 A형", choiceCount: 5,
    types: "aaaabbeeeeejjjjjjjjjccllgghgkkhlglgljhjg",
    officialUrl: "https://admission.konkuk.ac.kr/nctgrBbs/admission/12/6287/1191946/artclView.do",
  },
  {
    id: "konkuk-2024", universityId: "konkuk", year: 2024, admission: "구분 없음", paper: "인문·예체능계 영어 A형", choiceCount: 5,
    types: "aaaaaaeeeeeejeeegjghccccjjjjjjlljhjghkjh",
    officialUrl: "https://admission.konkuk.ac.kr/nctgrBbs/admission/12/6287/1188225/artclView.do",
  },
  {
    id: "konkuk-2023", universityId: "konkuk", year: 2023, admission: "구분 없음", paper: "인문·예체능계 영어 A형", choiceCount: 5,
    types: "aaaaaaaaeeccccccfllljjjjjjjkkghijjhljhjg",
    officialUrl: "https://admission.konkuk.ac.kr/nctgrBbs/admission/12/6287/1183221/artclView.do",
  },
  {
    id: "kyonggi-2026", universityId: "kyonggi", year: 2026, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "mmmmmmmmmmeeeeeeeeeeddddddddddgghighhihh",
    officialUrl: "https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4048&BOARD_SEQ=4&CONTENTS_NO=1&MENU_ID=290&SITE_NO=2",
  },
  {
    id: "kyonggi-2025", universityId: "kyonggi", year: 2025, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "mmmmmmmmmmeeeeeeeeeeddddddddddggghhighhi",
    officialUrl: "https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4044&BOARD_SEQ=4&CONTENTS_NO=1&MENU_ID=290&SITE_NO=2",
  },
  {
    id: "kyonggi-2024", universityId: "kyonggi", year: 2024, admission: "일반편입", paper: "인문계 영어", choiceCount: 4,
    types: "mmmmmmmmmmeeeeeeeeeeddddddddddgghghighhi",
    officialUrl: "https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4039&BOARD_SEQ=4&CONTENTS_NO=1&MENU_ID=290&SITE_NO=2",
  },
  {
    id: "kyonggi-2023", universityId: "kyonggi", year: 2023, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "eeeeeeeeeeaaaaaaaaaaddddddddddjjhlhjglhj",
    officialUrl: "https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4033&BOARD_SEQ=4&CONTENTS_NO=1&MENU_ID=290&SITE_NO=2",
  },
  {
    id: "kyunghee-2026", universityId: "kyunghee", year: 2026, admission: "구분 없음", paper: "인문·체육계열 영어", choiceCount: 5,
    types: "aaaaaaaeeeeeeejjhghjjjkhjlglikjjgjhkgghl",
    officialUrl: "https://iphak.khu.ac.kr/detail.do?menuurl=OLHcDjf5y8irJ9Yv2xNqow%3D%3D&board_seq=17130&pageNo=1&categoryid=30&userpwd=",
  },
  {
    id: "kyunghee-2025", universityId: "kyunghee", year: 2025, admission: "구분 없음", paper: "인문·체육계열 영어", choiceCount: 5,
    types: "aaaaaaaajeeffjjjhjgjjjhklgijgjjijjhkhljh",
    officialUrl: "https://iphak.khu.ac.kr/detail.do?menuurl=OLHcDjf5y8irJ9Yv2xNqow%3D%3D&board_seq=13765&pageNo=1&categoryid=30&userpwd=",
  },
  {
    id: "kyunghee-2024", universityId: "kyunghee", year: 2024, admission: "구분 없음", paper: "인문·체육계열 영어", choiceCount: 5,
    types: "aaaaaeeeeeeeejlkhjhjigjkliiljgkjjjlhklji",
    officialUrl: "https://iphak.khu.ac.kr/detail.do?menuurl=OLHcDjf5y8irJ9Yv2xNqow%3D%3D&board_seq=10800&pageNo=1&categoryid=30&userpwd=",
  },
  {
    id: "kyunghee-2023", universityId: "kyunghee", year: 2023, admission: "구분 없음", paper: "인문·체육계열 영어", choiceCount: 5,
    types: "aaaaaaaeeeeefjehhkhijhihhhjkljljhijlghkh",
    officialUrl: "https://iphak.khu.ac.kr/detail.do?board_seq=7892&menuurl=OLHcDjf5y8irJ9Yv2xNqow%3D%3D",
  },
  {
    id: "kwangwoon-2026", universityId: "kwangwoon", year: 2026, admission: "구분 없음", paper: "1교시 영어 A형", choiceCount: 5,
    types: "meffffffffcccccccccccjjjjjhkhjijkjhjhjjh",
    officialUrl: "https://iphak.kw.ac.kr/help/resources_view.php?bn=44559&m_type=PYEONIP&nPage=1&f=&s=",
  },
  {
    id: "kwangwoon-2025", universityId: "kwangwoon", year: 2025, admission: "구분 없음", paper: "1교시 영어 A형", choiceCount: 5,
    types: "meffffffffcccccccccccjjjjjhkhhgjhjjjhjjh",
    officialUrl: "https://iphak.kw.ac.kr/help/resources_view.php?bn=43870&m_type=PYEONIP&nPage=1&f=&s=",
  },
  {
    id: "kwangwoon-2024", universityId: "kwangwoon", year: 2024, admission: "구분 없음", paper: "1교시 영어 A형", choiceCount: 5,
    types: "meffffffffcccccccccccjjjgjjhhhhghjhjiljh",
    officialUrl: "https://iphak.kw.ac.kr/help/resources_view.php?bn=43146&m_type=PYEONIP&nPage=1&f=&s=",
  },
  {
    id: "dankook-2026", universityId: "dankook", year: 2026, admission: "구분 없음", paper: "인문계열·체육교육과 영어 A형", choiceCount: 4,
    types: "aaaaaaaaaadddddccccchhihghllghhhkgjhgjhg",
    officialUrl: "https://ipsi.dankook.ac.kr/jukjeon/doumi/ex_list.html?bbsid=juk_issue&ctg_cd=05&page=1&mode=view&bltn_seq=51005",
  },
  {
    id: "dankook-2025", universityId: "dankook", year: 2025, admission: "구분 없음", paper: "인문계열 영어 (오전)", choiceCount: 4,
    types: "aaaaaaaaaadddddcccccjhhlhhjglhjhjhhkjglh",
    officialUrl: "https://ipsi.dankook.ac.kr/jukjeon/doumi/ex_list.html?bbsid=juk_issue&ctg_cd=05&page=1&mode=view&bltn_seq=47760",
  },
  {
    id: "dankook-2024", universityId: "dankook", year: 2024, admission: "구분 없음", paper: "인문계열 영어 (오전)", choiceCount: 4,
    types: "aaaaaaaaaadddddcccccjlgjjhjhghjhjgkhjgji",
    officialUrl: "https://ipsi.dankook.ac.kr/jukjeon/doumi/ex_list.html?bbsid=juk_issue&ctg_cd=05&page=1&mode=view&bltn_seq=44669",
  },
  {
    id: "dankook-2023", universityId: "dankook", year: 2023, admission: "구분 없음", paper: "인문계열 영어 (오전)", choiceCount: 4,
    types: "aaaaaaaaaadddddcccccjhjhhjhljgjhjghjhjhg",
    officialUrl: "https://ipsi.dankook.ac.kr/jukjeon/doumi/ex_list.html?bbsid=juk_issue&camp_type=&ctg_cd=05&page=1&skey=&keyword=&mode=view&bltn_seq=42500",
  },
  {
    id: "duksung-2026", universityId: "duksung", year: 2026, admission: "구분 없음", paper: "영어 (1교시)", choiceCount: 4,
    types: "aaaafeeeeeddccddljgiiighjhlhiighi",
    officialUrl: "https://enter.duksung.ac.kr/data/view.php?bn=6939",
  },
  {
    id: "duksung-2025", universityId: "duksung", year: 2025, admission: "구분 없음", paper: "영어 (1교시)", choiceCount: 4,
    types: "bbaaffeeeedddccchlhhhhhhhijliilgh",
    officialUrl: "https://enter.duksung.ac.kr/data/view.php?bn=5369",
  },
  {
    id: "duksung-2024", universityId: "duksung", year: 2024, admission: "구분 없음", paper: "영어 (1교시)", choiceCount: 4,
    types: "bbbaaaffeeeedddddccjjhhihilhiglhg",
    officialUrl: "https://enter.duksung.ac.kr/data/view.php?bn=3432",
  },
  {
    id: "duksung-2023", universityId: "duksung", year: 2023, admission: "구분 없음", paper: "영어 (1교시)", choiceCount: 4,
    types: "eeeeeeffeaaaabbbbjjigljihijijgddddd",
    officialUrl: "https://enter.duksung.ac.kr/data/view.php?bn=1882",
  },
  {
    id: "dongguk-2026", universityId: "dongguk", year: 2026, admission: "구분 없음", paper: "인문계열 영어 A형", choiceCount: 5,
    types: "aaaaccccejeejejjgljgljjljjggjjgllghlhjjl",
    officialUrl: "https://ipsi.dongguk.edu/admission/html/transfer/dataView.asp?BOARD_IDX=37030",
  },
  {
    id: "dongguk-2025", universityId: "dongguk", year: 2025, admission: "구분 없음", paper: "인문계열 영어 A형", choiceCount: 5,
    types: "aaaaccccjjjjejejgjlgjlgllgliljijjhjjhljg",
    officialUrl: "https://ipsi.dongguk.edu/admission/html/transfer/dataView.asp?BOARD_IDX=34438",
  },
  {
    id: "dongguk-2024", universityId: "dongguk", year: 2024, admission: "구분 없음", paper: "인문계열 영어 A형", choiceCount: 5,
    types: "aaaaccccjjeejjjelgjgjhlgjljljjjhjjljjlji",
    officialUrl: "https://ipsi.dongguk.edu/admission/html/transfer/dataView.asp?BOARD_IDX=31859",
  },
  {
    id: "dongguk-2023", universityId: "dongguk", year: 2023, admission: "구분 없음", paper: "인문계열 영어 A형", choiceCount: 5,
    types: "aaaaccccjjjjeejelghjlijijjghgjjjjlgjjhjj",
    officialUrl: "https://ipsi.dongguk.edu/admission/html/transfer/dataView.asp?BOARD_IDX=29986",
  },
  {
    id: "myongji-2026", universityId: "myongji", year: 2026, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    types: "aaaeeccccceeejjghkihhhgghhkhkh",
    officialUrl: "https://iphak.mju.ac.kr/pages/?p=28&b=B_1_3&bn=30790&m=read&nPage=1&cate=%ED%8E%B8%EC%9E%85%ED%95%99&f=ALL&s=",
  },
  {
    id: "myongji-2025", universityId: "myongji", year: 2025, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    types: "aaajecccccjjjjjhggkgggkghgjhkh",
    officialUrl: "https://iphak.mju.ac.kr/pages/?p=28&b=B_1_3&bn=29543&m=read&nPage=1&cate=%ED%8E%B8%EC%9E%85%ED%95%99&f=ALL&s=",
  },
  {
    id: "myongji-2024", universityId: "myongji", year: 2024, admission: "구분 없음", paper: "인문 영어", choiceCount: 4,
    types: "aaaeecccccjjjjjhihkgghkghgjhkh",
    officialUrl: "https://iphak.mju.ac.kr/pages/?p=28&b=B_1_3&bn=28517&m=read&nPage=1&cate=%ED%8E%B8%EC%9E%85%ED%95%99&f=ALL&s=",
  },
  {
    id: "myongji-2023", universityId: "myongji", year: 2023, admission: "구분 없음", paper: "인문 영어", choiceCount: 4,
    types: "aaaeecccccggkhkhhhjjjjjlhkhkjh",
    officialUrl: "https://iphak.mju.ac.kr/pages/?p=28&b=B_1_3&bn=26863&m=read&cate=%ED%8E%B8%EC%9E%85%ED%95%99",
  },
  {
    id: "sogang-2026", universityId: "sogang", year: 2026, admission: "구분 없음", paper: "영어 (1차)", choiceCount: 5,
    types: "aaeeeekkkccccccagijliiijkiijig",
  },
  {
    id: "sogang-2025", universityId: "sogang", year: 2025, admission: "구분 없음", paper: "영어 (1차)", choiceCount: 5,
    types: "eeecckhhllhilgihghijjjhlghighj",
  },
  {
    id: "sogang-2024", universityId: "sogang", year: 2024, admission: "구분 없음", paper: "영어 (1차)", choiceCount: 5,
    types: "eeeejjmmlhccghlglglgilglgighik",
  },
  {
    id: "sogang-2023", universityId: "sogang", year: 2023, admission: "일반편입", paper: "영어 (일반편입)", choiceCount: 5,
    types: "ddaaccccgieeejjhjglgilhjlglhgk",
  },
  {
    id: "uos-2026", universityId: "uos", year: 2026, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 4,
    types: "aaajjllijililjjhjijhjikhjhkhjk",
    officialUrl: "https://admission.uos.ac.kr/admissionNew/freeBoard/view.do?list_id=ME1&seq=399&menuid=2002003003000000000&sort=2",
  },
  {
    id: "uos-2025", universityId: "uos", year: 2025, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 4,
    types: "baajccljjjjllhhjjijilijkjkjhkj",
    officialUrl: "https://admission.uos.ac.kr/admissionNew/freeBoard/view.do?list_id=ME1&seq=397&menuid=2002003003000000000&sort=4",
  },
  {
    id: "uos-2024", universityId: "uos", year: 2024, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 4,
    types: "ccaeejeeeabfkkghjjkllijhjhlijkjijijijgli",
    officialUrl: "https://admission.uos.ac.kr/admissionNew/freeBoard/view.do?list_id=ME1&seq=394&menuid=2002003003000000000&sort=7",
  },
  {
    id: "uos-2023", universityId: "uos", year: 2023, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 4,
    types: "baaeeejjejjjfffjkgkiihljljljlilkhgkljhji",
    officialUrl: "https://admission.uos.ac.kr/admissionNew/noticeBoard/view.do?list_id=ME1&seq=391&sort=10&menuid=2002003003000000000",
  },
  {
    id: "swu-2026", universityId: "swu", year: 2026, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    types: "aaaaaeeeeecccccdddddjjjjjjjgighilhhghghh",
    officialUrl: "https://admission.swu.ac.kr/bbs/board.php?bo_table=dataroom&wr_id=29020",
  },
  {
    id: "swu-2025", universityId: "swu", year: 2025, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    types: "aaaaaeeeeecccccdddddjjejjjjlhghgilhlgigh",
    officialUrl: "https://admission.swu.ac.kr/bbs/board.php?bo_table=dataroom&wr_id=28999",
  },
  {
    id: "swu-2024", universityId: "swu", year: 2024, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    types: "aaaaaeeeeecccccdddddjjjjjjhihhllhhhhghjh",
    officialUrl: "https://admission.swu.ac.kr/bbs/board.php?bo_table=dataroom&wr_id=28976",
  },
  {
    id: "swu-2023", universityId: "swu", year: 2023, admission: "구분 없음", paper: "영어 (오전)", choiceCount: 4,
    types: "aaaaaeeeeecccccdddddeejjfjeliglhigjhhghi",
    officialUrl: "https://admission.swu.ac.kr/bbs/board.php?bo_table=dataroom&wr_id=28951",
  },
  {
    id: "skku-2026", universityId: "skku", year: 2026, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "aaaaacccccjjjjjjjjjjlllgglhjihhlhjljhjhggihgiiljil",
  },
  {
    id: "skku-2025", universityId: "skku", year: 2025, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "aaaaaccccceeejejejjjjjllglgjhhjhlliijjihiljjhgjhhl",
  },
  {
    id: "skku-2024", universityId: "skku", year: 2024, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "aaaaaccccceejejejjejllgklghlliihijigijhjjhjkihlhhl",
  },
  {
    id: "skku-2023", universityId: "skku", year: 2023, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "cccccaaaaajjjjjjjjjklllkiihjgjglhhhglhihjhilklhjii",
  },
  {
    id: "sejong-2026", universityId: "sejong", year: 2026, admission: "구분 없음", paper: "인문계 영어 A형", choiceCount: 4,
    types: "eeeeeeeeeebbbbbdddddddddddddddcccccccccccccccjihhhhkghlhhihg",
    officialUrl: "https://ipsi.sejong.ac.kr/ipsi/assistant/exam-questions.do?mode=view&articleNo=2723",
  },
  {
    id: "sejong-2025", universityId: "sejong", year: 2025, admission: "구분 없음", paper: "인문계 영어 A형", choiceCount: 4,
    types: "eeeeeeeeeebbbbbdddddddddddddddcccccccccccccccjjhjghhjlhhhlhj",
    officialUrl: "https://ipsi.sejong.ac.kr/ipsi/assistant/exam-questions.do?mode=view&articleNo=2719",
  },
  {
    id: "sejong-2024", universityId: "sejong", year: 2024, admission: "구분 없음", paper: "인문계 영어 A형", choiceCount: 4,
    types: "eeeeeeeeeebbbbbdddddddddddddddcccccccccccccccjliihhhhhilhjgk",
    officialUrl: "https://ipsi.sejong.ac.kr/ipsi/assistant/exam-questions.do?mode=view&articleNo=2713",
  },
  {
    id: "sejong-2023", universityId: "sejong", year: 2023, admission: "구분 없음", paper: "인문계 영어 A형", choiceCount: 4,
    types: "eeeeeeeeeebbbbbdddddddddddddddcccccccccccccccjhhhjhhlhjggikh",
    officialUrl: "https://ipsi.sejong.ac.kr/ipsi/assistant/exam-questions.do?mode=view&articleNo=2709&title=2023%ED%95%99%EB%85%84%EB%8F%84+%ED%8E%B8%EC%9E%85%ED%95%99%EB%AA%A8%EC%A7%91+%EA%B8%B0%EC%B6%9C%EB%AC%B8%EC%A0%9C+%EC%95%88%EB%82%B4",
  },
  {
    id: "sookmyung-2026", universityId: "sookmyung", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 5,
    types: "aaaaddddddddefffjiiiihhhghggijhii",
    officialUrl: "https://admission.sookmyung.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=54057",
  },
  {
    id: "sookmyung-2025", universityId: "sookmyung", year: 2025, admission: "구분 없음", paper: "영어 A형", choiceCount: 5,
    types: "aaaadeeeeeeeeeddhhhjljhhhhihhhhii",
    officialUrl: "https://admission.sookmyung.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=52922",
  },
  {
    id: "sookmyung-2024", universityId: "sookmyung", year: 2024, admission: "구분 없음", paper: "영어 A형", choiceCount: 5,
    types: "aaaddddddeeeeeeejgjgjgghhhhhhhiih",
    officialUrl: "https://admission.sookmyung.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=51928",
  },
  {
    id: "sookmyung-2023", universityId: "sookmyung", year: 2023, admission: "구분 없음", paper: "영어 (1회차)", choiceCount: 5,
    types: "aaaaaaaaeeeeeeeedddddddeiiiijgjjg",
    officialUrl: "https://admission.sookmyung.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=50989",
  },
  {
    id: "soongsil-2026", universityId: "soongsil", year: 2026, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "cceeeeaaaaghihighlghllhihihlhihhlhiiihhllhhhlhhihh",
    officialUrl: "https://admission.ssu.ac.kr/board/exam_view.asp?number=134&flag2=3&page_no=1_4_5",
  },
  {
    id: "soongsil-2025", universityId: "soongsil", year: 2025, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "cceeeeaaaalhglhgjjhgglhhhjglhgjhgjhllhhhhhglhjhlkl",
    officialUrl: "https://admission.ssu.ac.kr/board/exam_view.asp?number=126&flag2=3&page_no=1_4_5",
  },
  {
    id: "soongsil-2024", universityId: "soongsil", year: 2024, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "cceeeeaaaallhlhghhhhjhglhhhhhhhhjhhjhghjlijjjjhkjh",
    officialUrl: "https://admission.ssu.ac.kr/board/exam_view.asp?number=123&flag2=3&page_no=1_4_5",
  },
  {
    id: "soongsil-2023", universityId: "soongsil", year: 2023, admission: "구분 없음", paper: "인문계 영어", choiceCount: 4,
    types: "cceeeeaaaajlhjhhgghhlhglhgjigjlglhhkhhhlhhjlhlhjgh",
    officialUrl: "https://iphak.ssu.ac.kr/board/exam_view.asp?number=117&srchoption=&keyword=&flag=&flag2=3&page=1&page_no=1_4_5",
  },
  {
    id: "ajou-2026", universityId: "ajou", year: 2026, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "eeeeedddddcccchhihgliihgilhhilhglggilkgilhgjlhgilg",
    officialUrl: "https://www.iajou.ac.kr/pasttest/view.php?bn=78458&m_type=PYEONIP",
  },
  {
    id: "ajou-2025", universityId: "ajou", year: 2025, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "eejjjeeeeecccciiiiglkhgilhjhkihihighiihhhhghlhgiik",
    officialUrl: "https://www.iajou.ac.kr/pasttest/view.php?bn=76487&m_type=PYEONIP",
  },
  {
    id: "ajou-2024", universityId: "ajou", year: 2024, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "eeeejdddddcccciiiigjlhgjhlgjjhghklhhghhhiigliilhhi",
    officialUrl: "https://www.iajou.ac.kr/pasttest/view.php?bn=75179&m_type=PYEONIP",
  },
  {
    id: "ajou-2023", universityId: "ajou", year: 2023, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "eeeeedddddcccciiiigjlhgkhlljjhghklhhlggikllgighkii",
    officialUrl: "https://www.iajou.ac.kr/pasttest/view.php?bn=69051&m_type=PYEONIP&nPage=0&f=&s=",
  },
  {
    id: "ewha-2026", universityId: "ewha", year: 2026, admission: "구분 없음", paper: "인문계열 영어 (유형 1)", choiceCount: 5, bank: { from: 41, size: 20 },
    types: "aaaaabbbbbkeeeeefffffccccjjjjgjiijgjijgieeeeeeeeee",
  },
  {
    id: "ewha-2025", universityId: "ewha", year: 2025, admission: "구분 없음", paper: "인문계열 영어 (유형 1)", choiceCount: 5, bank: { from: 41, size: 20 },
    types: "aaaaabbbbbkeeeeeeffffccccjijijjijghjhjgheeeeeeeeee",
  },
  {
    id: "ewha-2024", universityId: "ewha", year: 2024, admission: "구분 없음", paper: "인문계열 영어 (유형 1)", choiceCount: 5, bank: { from: 41, size: 20 },
    types: "aaaaabbbbbkfffffffeeeccccjjjjijjjhjjhhhjeeeeeeeeee",
  },
  {
    id: "ewha-2023", universityId: "ewha", year: 2023, admission: "구분 없음", paper: "인문계열 영어 (유형 1)", choiceCount: 5, bank: { from: 41, size: 20 },
    types: "aaaaabbbbbkefffffffffccccjijijjhjjhjjjhheeeeeeeeee",
  },
  {
    id: "inha-2026", universityId: "inha", year: 2026, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "jjjgkkkkkkkghhkgkjhjjjjjggkkkkkghhgkilhg",
    officialUrl: "https://admission.inha.ac.kr/cms/FR_BBS_CON/BoardView.do?MENU_ID=230&SITE_NO=2&BOARD_SEQ=2&BBS_SEQ=205",
  },
  {
    id: "inha-2025", universityId: "inha", year: 2025, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "jjjgkkkkkkkkklgljhkhjjgggkkkkkkkllkgkhgj",
    officialUrl: "https://admission.inha.ac.kr/cms/FR_BBS_CON/BoardView.do?MENU_ID=230&SITE_NO=2&BOARD_SEQ=2&BBS_SEQ=187",
  },
  {
    id: "inha-2024", universityId: "inha", year: 2024, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "jjjgiihhhhkkkkjhjhjhjjjjghilhgkkkjiijgki",
    officialUrl: "https://admission.inha.ac.kr/cms/FR_BBS_CON/BoardView.do?MENU_ID=230&SITE_NO=2&BOARD_SEQ=2&BBS_SEQ=175",
  },
  {
    id: "inha-2023", universityId: "inha", year: 2023, admission: "구분 없음", paper: "인문계열 영어", choiceCount: 5,
    types: "jjjgkkkkgkklihjkljlhjjjgkkkkkgkhhhgjgjlh",
    officialUrl: "https://admission.inha.ac.kr/cms/FR_BBS_CON/BoardView.do?MENU_ID=230&SITE_NO=2&BOARD_SEQ=2&BBS_SEQ=156",
  },
  {
    id: "cau-2026", universityId: "cau", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "aaaaaaammccceeeeeeeeffffffkgkhgjkgkgjigi",
    officialUrl: "https://admission.cau.ac.kr/detail.do?menuurl=N8k61QHZh8h%2bjzuIpvU9og%3d%3d&board_seq=3224&categoryid=15&pageNo=1",
  },
  {
    id: "cau-2025", universityId: "cau", year: 2025, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "aaaaaaammccceeeeeeeejjjjjjkgkhgikgjigikh",
    officialUrl: "https://admission.cau.ac.kr/detail.do?menuurl=N8k61QHZh8h%2bjzuIpvU9og%3d%3d&board_seq=3071&categoryid=15&pageNo=1",
  },
  {
    id: "cau-2024", universityId: "cau", year: 2024, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "aaaaaaammccceeeeeeeejjjjjjkijijlkgjhkgkh",
    officialUrl: "https://admission.cau.ac.kr/detail.do?menuurl=N8k61QHZh8h%2bjzuIpvU9og%3d%3d&board_seq=2871&categoryid=15&pageNo=1",
  },
  {
    id: "cau-2023", universityId: "cau", year: 2023, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "aaaaaaammcccjeeeeeejjjjejjhhkkjgjgkikhji",
    officialUrl: "https://admission.cau.ac.kr/detail.do?menuurl=N8k61QHZh8h%2bjzuIpvU9og%3d%3d&board_seq=2706",
  },
  {
    id: "hufs-2026", universityId: "hufs", year: 2026, admission: "구분 없음", paper: "T1-1 영어 A형", choiceCount: 4,
    types: "eeeeaaaaaaaaaddddccccglghghgljghghghjghjhlghghjghj",
    officialUrl: "https://adms.hufs.ac.kr/cms/FrBbsCon/BoardView.do?MENU_ID=640&SITE_NO=2&BOARD_SEQ=1&BBS_SEQ=20709",
  },
  {
    id: "hufs-2025", universityId: "hufs", year: 2025, admission: "구분 없음", paper: "T1-1 영어 A형", choiceCount: 4,
    types: "eeeeaaaaaaaaaddddccccghghghghjghjigjighjghglghlghj",
    officialUrl: "https://adms.hufs.ac.kr/cms/FrBbsCon/BoardView.do?MENU_ID=640&SITE_NO=2&BOARD_SEQ=1&BBS_SEQ=20697",
  },
  {
    id: "hufs-2024", universityId: "hufs", year: 2024, admission: "구분 없음", paper: "T1 영어 A형", choiceCount: 4,
    types: "eeeeaaaaaaaaaddddccccgjhjgjghjghghghlghlhighgijghj",
    officialUrl: "https://adms.hufs.ac.kr/cms/FrBbsCon/BoardView.do?MENU_ID=640&SITE_NO=2&BOARD_SEQ=1&BBS_SEQ=20678",
  },
  {
    id: "hufs-2023", universityId: "hufs", year: 2023, admission: "구분 없음", paper: "T1 영어 A형", choiceCount: 4,
    types: "eeeeaaaaaaaaaddddccccghjlhjghjghhjghjghjghhjghjghj",
    officialUrl: "https://adms.hufs.ac.kr/cms/FrBbsCon/BoardView.do?MENU_ID=640&SITE_NO=2&BOARD_SEQ=1&BBS_SEQ=20672",
  },
  {
    id: "kau-2026", universityId: "kau", year: 2026, admission: "구분 없음", paper: "영어", choiceCount: 4,
    types: "aaaaajjjjjlljjjjjjijgjijgjikji",
    officialUrl: "https://ibhak.kau.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=6118",
  },
  {
    id: "kau-2025", universityId: "kau", year: 2025, admission: "구분 없음", paper: "영어", choiceCount: 4,
    types: "aaaaajjjjjlljjjjjjijgjikijijki",
    officialUrl: "https://ibhak.kau.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=6046",
  },
  {
    id: "kau-2024", universityId: "kau", year: 2024, admission: "구분 없음", paper: "영어", choiceCount: 4,
    types: "aaaaajjjjjlljjjjjijijgkgjijiji",
    officialUrl: "https://ibhak.kau.ac.kr/admission/html/transfer/previousView.asp?p_board_idx=5973",
  },
  {
    id: "kau-2023", universityId: "kau", year: 2023, admission: "구분 없음", paper: "영어", choiceCount: 4,
    types: "aaaaajjjjjlljjjjjgjhjgkiiiihji",
  },
  {
    id: "hansung-2026", universityId: "hansung", year: 2026, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "mmmmmefeeeedeeegjhljhlijgjhljkgjilgkjgjigjllkjhgji",
    officialUrl: "https://enter.hansung.ac.kr/?m1=menu08&m2=board_detail&id=231747&name=sub03&board=entrance_data%2Fdownload",
  },
  {
    id: "hansung-2025", universityId: "hansung", year: 2025, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "mmmmmeeeeeeffefgjjjkjjligjljlhlljhglkigjhjlhglhjlh",
    officialUrl: "https://enter.hansung.ac.kr/?m1=menu08&m2=board_detail&id=225710&name=sub03&board=entrance_data%2Fdownload",
  },
  {
    id: "hansung-2024", universityId: "hansung", year: 2024, admission: "구분 없음", paper: "영어 A형", choiceCount: 4,
    types: "mmmmmefeeeefeeeegjhjlkllhgljjlhjihgjljlhlljjljhgjh",
    officialUrl: "https://enter.hansung.ac.kr/?m1=menu08&m2=board_detail&id=217957&name=sub03&board=entrance_data%2Fdownload",
  },
  {
    id: "hanyang-2026", universityId: "hanyang", year: 2026, admission: "구분 없음", paper: "인문 영어 A형 (서울)", first: 2, choiceCount: 5,
    types: "aaaaeeecfhhhhhhlghhjhlhlhlgjhlhjhjhlhlhj",
    officialUrl: "https://go.hanyang.ac.kr/web/pds/pds_view.do?bn=20580&m_type=PYEONIP",
  },
  {
    id: "hanyang-2025", universityId: "hanyang", year: 2025, admission: "구분 없음", paper: "인문 영어 A형 (서울)", first: 2, choiceCount: 5,
    types: "aaaaaaeeeejeejjjjjfhlgggggghhgljggi",
    officialUrl: "https://go.hanyang.ac.kr/web/pds/pds_view.do?bn=17931&m_type=PYEONIP",
  },
  {
    id: "hanyang-2024", universityId: "hanyang", year: 2024, admission: "구분 없음", paper: "인문 영어 A형 (서울)", choiceCount: 5,
    types: "aaaaaaaajeeejjjigkgghhhhhhhhlhjlhhg",
    officialUrl: "https://go.hanyang.ac.kr/web/pds/pds_view.do?bn=13605&m_type=PYEONIP",
  },
  {
    id: "hanyang-2023", universityId: "hanyang", year: 2023, admission: "구분 없음", paper: "인문 영어 A형 (서울)", first: 2, choiceCount: 5,
    types: "caaaaaaeeeeeejjjjjjejjjhjjjkihhjhglgljhh",
    officialUrl: "https://go.hanyang.ac.kr/web/pds/pds_view.do?bn=9709&m_type=PYEONIP",
  },
  {
    id: "hongik-2026", universityId: "hongik", year: 2026, admission: "구분 없음", paper: "인문 영어 A형 (서울)", choiceCount: 4,
    types: "aaaaaaaaaacccccccceeeeeeeeeeikiikiigihgh",
    officialUrl: "https://www.hongik.ac.kr/kr/admission/previous-question-transfer.do?mode=view&articleNo=151421",
  },
  {
    id: "hongik-2025", universityId: "hongik", year: 2025, admission: "구분 없음", paper: "인문 영어 A형 (서울)", choiceCount: 4,
    types: "aaaaaaaaaacccccccceeeeeeeeeeghiiiiiigihi",
    officialUrl: "https://www.hongik.ac.kr/kr/admission/previous-question-transfer.do?mode=view&articleNo=136463",
  },
  {
    id: "hongik-2024", universityId: "hongik", year: 2024, admission: "구분 없음", paper: "인문 영어 A형 (서울)", choiceCount: 4,
    types: "aaaaaaaaaacccccccceeeeeeeeeeihihihjigigi",
    officialUrl: "https://www.hongik.ac.kr/kr/admission/previous-question-transfer.do?mode=view&articleNo=93222",
  },
  {
    id: "hongik-2023", universityId: "hongik", year: 2023, admission: "구분 없음", paper: "인문 영어 A형 (서울)", choiceCount: 4,
    types: "aaaaaaaaaacccccccceeeeeeeeeeihiiggkihkhg",
    officialUrl: "https://www.hongik.ac.kr/kr/admission/previous-question-transfer.do?mode=view&articleNo=28124",
  },
];

const LETTER = { vocabulary: "V", grammar: "G", logic: "L", reading: "R" } as const;

/** The subject of every question follows from its type. */
export const EXAMS: Exam[] = PAPERS.map((e) => ({
  ...e, subjects: [...e.types].map((t) => LETTER[QUESTION_TYPES[t].subject]).join(""),
}));

export const ADMISSIONS = ["일반편입", "학사편입"] as const;
export const YEARS = [...new Set(EXAMS.map((e) => e.year))].sort((a, b) => b - a);

export const findUniversity = (id: string) => UNIVERSITIES.find((u) => u.id === id);
export const findExam = (id: string) => EXAMS.find((e) => e.id === id);

export function searchUniversities(text: string, limit = 6) {
  const query = text.trim();
  if (!query) return [];
  return UNIVERSITIES.filter((u) => u.name.includes(query) || u.shortName.includes(query)).slice(0, limit);
}

/** The university the typed text means: an exact name, or the only one that matches. */
export function resolveUniversity(text: string) {
  const name = text.trim();
  if (!name) return undefined;
  const matches = searchUniversities(name, 2);
  return UNIVERSITIES.find((u) => u.name === name || u.shortName === name) ?? (matches.length === 1 ? matches[0] : undefined);
}
