# 편입 TRACE

편입 영어 기출을 채점하고, 약한 영역을 찾아 바로 연습하는 웹 서비스예요.

> **초기 배포판**이에요. 정식 배포는 2027년 1월 16일입니다. 모든 화면 위에 같은 안내가 보여요.

## 목차

1. [할 수 있는 일](#할-수-있는-일)
2. [실행](#실행)
3. [전체 구조](#전체-구조)
4. [웹 아키텍처](#웹-아키텍처)
5. [서버 아키텍처](#서버-아키텍처)
6. [데이터 흐름](#데이터-흐름)
7. [데이터베이스](#데이터베이스)
8. [API](#api)
9. [기출과 정답표](#기출과-정답표)
10. [연습문제 출제 과정](#연습문제-출제-과정)
11. [문서와 정답 관리](#문서와-정답-관리)
12. [저작권 기준](#저작권-기준)
13. [보안](#보안)
14. [배포](#배포)
15. [검사](#검사)
16. [알려진 한계](#알려진-한계)

## 할 수 있는 일

- 대학을 찾고, 최근 4개년(2023~2026학년도) 영어 시험 중에서 골라요. 공식 게시글이 확인된 시험은 바로 이동해요.
- 내 답 번호를 입력하면 서버가 채점해요. 직접 채점했다면 오답과 미풀이 번호만 기록할 수도 있어요.
- 어휘·문법·논리·독해별로 문항 수, 정답, 오답, 미풀이, 정답률, 오답률을 보여 줘요.
- 동의어, 어법 오류, 빈칸, 주제, 추론 등 13개 유형별로 약한 순서와 틀린 번호를 보여 줘요.
- 이음편입 X 편입 TRACE 정답지를 화면과 PDF로 볼 수 있어요.
- 가장 약한 영역 5문제, 또는 목표 대학의 영역 비율에 맞춘 10문제를 바로 풀어요.

## 실행

Node 24 이상과 pnpm이 필요해요. 환경 변수는 없어도 돼요. 연습문제와 자동 채점은 `data/`에 `questions.json`과 `keys.json`이 있어야 동작해요([문서와 정답 관리](#문서와-정답-관리)).

```bash
pnpm install
pnpm dev        # http://localhost:3100
```

| 환경 변수 | 기본값 | 뜻 |
|---|---|---|
| `DATA_DIR` | `./data` | SQLite, 정답(`keys.json`), 연습문제(`questions.json`), 정답지 PDF를 두는 폴더 |
| `PORT` | `3100`(Docker) | 서버 포트 |

## 전체 구조

```mermaid
flowchart LR
  U[사용자 브라우저] -->|HTTPS| T[Cloudflare 터널<br/>trace-tunnel]
  T -->|Docker 내부망| W[Next.js 서버<br/>trace-web :3100]
  W --> D[(trace_data 볼륨<br/>SQLite · 정답 · 연습문제 · 정답지 PDF)]
  U -.->|새 탭으로 이동| A[대학 입학처<br/>공식 게시글]
```

서버 한 대에서 화면, API, 데이터베이스가 함께 돌아요. 시험지는 우리 서버를 거치지 않고 대학 사이트에서 바로 열려요.

| 기술 | 쓰는 이유 |
|---|---|
| Next.js 16 App Router, React 19 | 화면과 API를 한 프로젝트로 운영 |
| TypeScript | 시험·답안 형식을 컴파일할 때 검사 |
| Tailwind CSS 4 | 피그마 디자인 토큰을 `globals.css` 한 곳에서 관리 |
| SQLite (`node:sqlite`) | Node에 내장돼 추가 설치와 비용이 없음 |
| Docker Compose | 같은 이미지를 어디서나 실행 |

## 웹 아키텍처

기본은 서버 컴포넌트예요. 입력이 필요한 부분만 클라이언트 컴포넌트(`"use client"`)로 나눴어요.

| 주소 | 화면 | 클라이언트 컴포넌트 |
|---|---|---|
| `/` | 대학 찾기 | `HomeSearch`, `UniversityField` |
| `/exams?university=dankook` | 기출 목록과 필터 | `ExamFilter` |
| `/exams/:id` | 풀이 단계 선택 | |
| `/exams/:id/answer` | 내 답 입력 (정답표가 있는 시험만) | `AnswerForm` |
| `/exams/:id/key` | 정답지 (번호, 영역, 유형, 정답, 출처) | |
| `/exams/:id/record` | 오답·미풀이 직접 기록 | `RecordForm` |
| `/analyses/:id` | 분석 결과 | `PracticeForms` |
| `/study` | 내 공부 | `PracticeForms` |
| `/practices/:id` | 문제 풀기, 제출 후에는 결과 | `Solver` |

```
src/
  app/          화면(page.tsx)과 API(route.ts)
  components/   화면 조각
  lib/
    catalog.ts    대학과 시험 목록
    keys.ts       데이터 폴더의 정답과 정답지를 읽음 (서버 코드에서만 import)
    questions.ts  데이터 폴더의 연습문제를 읽고 형식을 검사
    score.ts      채점과 영역 분석 (순수 함수)
    store.ts      저장과 조회
    db.ts         SQLite 연결, 테이블 생성, 마이그레이션
    guard.ts      요청 크기와 하루 생성 수 제한
```

화면 상단 안내와 헤더 높이는 `globals.css`의 `--notice`, `--top` 변수로 관리해요. 전체 화면을 덮는 대기 화면과 첫 화면의 높이가 이 값을 따라가요.

## 서버 아키텍처

```mermaid
flowchart TD
  R[route.ts<br/>요청 검증] --> G[guard.ts<br/>크기·횟수 제한]
  R --> S[score.ts<br/>채점·분석]
  R --> ST[store.ts]
  P[page.tsx<br/>서버 컴포넌트] --> ST
  P --> S
  ST --> DB[db.ts] --> F[(trace.db)]
  J[(keys.json<br/>정답지 PDF)] --> K[keys.ts]
  K --> R
  K --> P
  QJ[(questions.json)] --> Q[questions.ts] --> ST
```

- **채점은 항상 서버에서 해요.** 연습문제를 푸는 동안에는 정답과 해설을 브라우저로 보내지 않아요.
- **결과에 정답표를 함께 저장해요.** 나중에 정답표를 고쳐도 예전 결과는 바뀌지 않아요. 연습 세트도 출제된 문제 전체를 저장해요.
- **제출은 한 번만 반영돼요.** 응답이 끊겨 다시 보내도 첫 제출이 유지돼요.

## 데이터 흐름

```mermaid
sequenceDiagram
  actor U as 사용자
  participant W as 웹 화면
  participant A as API
  participant D as SQLite
  U->>W: 대학과 시험 선택
  W-->>U: 대학 공식 게시글로 연결 (새 탭)
  U->>W: 내 답 번호 입력
  W->>A: POST /api/analyses { examId, answers }
  A->>A: 정답표와 비교, 미확정 문항 제외
  A->>D: 내 답, 정답표, 오답·미풀이 번호 저장
  A-->>W: { id }
  W-->>U: 영역별 정답률과 오답률
  U->>W: 취약 영역 연습 시작
  W->>A: POST /api/practices
  A->>D: 문제를 뽑고 보기 순서를 섞어 저장
  U->>W: 답안 제출
  W->>A: POST /api/practices/:id/submit
  W-->>U: 채점 결과와 해설
```

## 데이터베이스

파일 하나(`DATA_DIR/trace.db`)를 WAL 모드로 써요. 회원 정보는 없어요.

```mermaid
erDiagram
  analyses {
    TEXT id PK "UUID"
    TEXT exam_id "catalog.ts의 시험 ID"
    TEXT wrong "오답 번호 JSON"
    TEXT unsolved "미풀이 번호 JSON"
    TEXT graded "내 답과 정답표 JSON, 직접 기록이면 NULL"
    TEXT created_at
  }
  practices {
    TEXT id PK "UUID"
    TEXT kind "university 또는 subject"
    TEXT target "대학 ID 또는 영역"
    TEXT questions "출제된 문제 JSON"
    TEXT answers "제출한 답 JSON, 제출 전에는 NULL"
    TEXT created_at
    TEXT submitted_at
  }
```

서버가 처음 DB를 열 때 테이블을 만들고, 첫 배포판 DB에 `graded` 열이 없으면 추가해요. 기존 기록은 그대로 남아요(`store.test.ts`에서 확인).

## API

| 요청 | 본문 | 응답 |
|---|---|---|
| `POST /api/analyses` | `{ examId, answers: number[] }` 자동 채점. 문항 순서대로 1부터의 보기 번호, 미풀이는 0 | `201 { id }` |
| `POST /api/analyses` | `{ examId, wrong: number[], unsolved: number[] }` 직접 기록. 시험지에 인쇄된 번호 | `201 { id }` |
| `POST /api/practices` | `{ kind: "university" \| "subject", target }` | `201 { id }` |
| `GET /api/practices/:id` | | 문제와 제출 여부. 정답은 포함하지 않아요 |
| `POST /api/practices/:id/submit` | `{ answers: number[] }` (0~3 보기, 4 모르겠어요) | `{ submitted: true }` |
| `GET /api/exams/:id/answer-sheet` | | 정답지 PDF. 없으면 `404` |
| `GET /api/health` | | `{ status: "ok" }` |

| 오류 | 뜻 |
|---|---|
| `400` | 형식이나 번호가 잘못됨, 또는 정답표가 없는 시험의 자동 채점 요청 |
| `404` | 없는 시험, 연습, 정답지 |
| `429` | 하루 생성 한도 초과 |
| `503` | 서버에 연습문제 파일이 없거나 형식이 잘못됨 |

## 기출과 정답표

`src/lib/catalog.ts`에는 대학마다 **최근 4개년(2023~2026학년도) 인문계 영어 시험**이 학년도별로 하나씩 있어요. 시험지를 확인하지 못한 학년도는 비어 있어요. 자연계 수학 등 다른 과목은 넣지 않았어요.

| 값 | 뜻 |
|---|---|
| `officialUrl` | 대학 입학처의 공식 게시글. 직접 열어 학년도를 확인한 것만 넣고, 없으면 비워 둬요 |
| `types` | 문항 순서대로 유형 한 글자(`a`~`m`). 뜻은 `types.ts`의 `QUESTION_TYPES`에 있고, 영역은 유형에서 자동으로 정해져요 |
| `bank` | 마지막 문항들이 보기 묶음(예: 20개)을 함께 쓸 때만. 이화여대 41번부터 |
| `first` | 첫 문제의 번호가 1이 아닐 때만. 한양대는 1번이 문제 유형 표시라서 2 |
| `admission` | 게시글에 일반·학사 구분이 없으면 `구분 없음` |

정답은 두 종류예요. 화면과 정답지에 항상 출처를 표시해요. 정답은 이 저장소에 없고 서버의 데이터 폴더에만 있어요([문서와 정답 관리](#문서와-정답-관리)).

| 출처 | 만드는 방법 |
|---|---|
| 대학 공식 정답 (`official`) | 대학이 공개한 정답표의 번호를 옮김 |
| TRACE 자체 풀이 (`trace`) | GPT, Gemini, Claude 중 둘 이상이 서로의 답을 모른 채 풀고, 모두 일치한 번호만 채택. 다르면 더 깊게 다시 풀고, 그래도 갈리면 `0`(미확정)으로 두고 채점에서 제외 |

자체 풀이 방식은 공식 정답이 있는 단국대와 경기대 시험으로 먼저 확인했어요. 공식 정답이 있는 시험은 자체 풀이 대신 공식 정답을 써요. 다른 대학 시험에서도 같은 정확도라는 보장은 아니에요.

**시험 추가하기**: 공식 게시글을 직접 열어 학년도·과목·문항 수를 확인하고 `catalog.ts`에 넣어요. 확인된 정답이 있을 때만 `keys.json`에 추가해요. 정답표가 없으면 직접 기록 방식만 보여요. 이미 올린 시험의 ID는 바꾸거나 지우지 마세요. 예전 결과 주소가 그 ID를 찾아요.

## 연습문제 출제 과정

```mermaid
flowchart LR
  A[유형·난이도 기준] --> B[Gemini가 새로 작성]
  B --> C[GPT가 정답을 모른 채 풀이]
  C -->|일치| D[Claude가 해설과 형식 검토]
  C -->|불일치| X[버림]
  D --> E[questions.json]
  E --> F[대학별 영역 비율로 출제]
```

- 기출을 옮기거나 바꿔 쓰지 않아요. 기출에서는 영역 비율과 문항 수만 참고해요.
- `choices`의 첫 번째가 정답이고, 출제할 때마다 순서를 섞어요.
- 학교별 연습은 그 대학 시험의 영역 비율로 10문제를 뽑아요. 시험 정보가 없는 대학은 네 영역을 고르게 내요.

## 문서와 정답 관리

이 저장소는 공개예요. **정답, 연습문제와 우리가 만든 문서는 깃허브에 올리지 않고**, 서버의 데이터 폴더에 두고 API로만 내보내요.

| 파일 | 내용 |
|---|---|
| `DATA_DIR/keys.json` | `{ "시험 ID": { "source": "official" 또는 "trace", "answers": "..." } }` |
| `DATA_DIR/questions.json` | 연습문제와 해설. 영역마다 10문제 이상이어야 해요 |
| `DATA_DIR/answer-sheets/<시험 ID>.pdf` | 이음편입 X 편입 TRACE 정답지 |

- `answers`는 문항마다 한 글자예요. `1`~`9` 다음은 `a`(10번)부터 `k`(20번)이고, `0`은 미확정이에요.
- 길이나 보기 번호가 시험과 맞지 않는 정답은 쓰지 않아요. 그 시험은 직접 기록 방식만 보여요.
- 파일을 바꾸면 다시 배포하지 않아도 바로 반영돼요.
- `.gitignore`와 `.dockerignore`가 `data/`, `keys.json`, `questions.json`, PDF, 한글, 워드, 엑셀, 압축 파일을 막아요.

서버에 올리기:

```bash
docker cp keys.json trace-web:/data/keys.json
docker cp questions.json trace-web:/data/questions.json
docker cp answer-sheets trace-web:/data/
```

## 저작권 기준

- 기출 PDF, 지문, 문제, 보기를 저장소·서버·화면에 넣지 않아요. 대학의 공식 게시글로만 연결해요.
- 다른 출판사의 해설집이나 정답지를 옮기지 않아요. 정답지는 대학 공식 정답이나 자체 풀이로만 새로 만들어요.
- 저장하는 것은 시험 ID, 공식 주소, 영역, 유형, 정답 번호, 사용자의 답 번호와 결과뿐이에요.
- 시험 문제의 저작권은 해당 대학에 있어요. 일부 대학은 게시글이나 시험지에 무단 사용 금지 문구를 두고 있으니, 정식 배포 전에 사용 허락을 확인해야 해요.

## 보안

- 모든 입력은 서버에서 형식, 범위, 중복을 다시 검사해요. 요청 본문은 8KB까지만 읽어요.
- SQL은 모두 바인딩 변수를 써요.
- 익명 요청으로 디스크가 차지 않게 하루 생성 수를 2만 건으로 제한해요.
- 결과 주소는 추측하기 어려운 UUID예요. 다만 **주소를 아는 사람은 누구나 볼 수 있어요.** 개인정보는 저장하지 않아요.
- 컨테이너는 일반 사용자(`node`)로 실행하고, 포트는 서버 내부(`127.0.0.1`)에만 열어요.

## 배포

```bash
docker compose up -d --build
```

- `trace_data` 볼륨에 기록이 남아요. `docker compose down -v`는 기록까지 지우니 쓰지 마세요.
- 밖에서 접속하려면 HTTPS 터널이나 리버스 프록시가 필요해요. 지금은 `trace-tunnel` 컨테이너(Cloudflare 무료 터널)를 쓰고, **이 컨테이너를 다시 시작하면 임시 주소가 바뀌어요.** 웹만 다시 배포하면 주소는 유지돼요.

상태 확인:

```bash
curl http://127.0.0.1:3100/api/health
```

## 검사

```bash
pnpm test        # 채점, 분석, 데이터 형식, 정답 파일, 연습문제 파일, DB 마이그레이션
pnpm typecheck
pnpm lint
pnpm build
```

PR을 올리면 GitHub Actions가 같은 검사를 실행해요.

## 알려진 한계

- 배점은 반영하지 않아요. 점수 대신 정답률이에요.
- 로그인이 없어서 지난 결과를 다시 보려면 결과 주소를 저장해야 해요.
- SQLite 파일 하나를 쓰므로 서버를 여러 대로 늘리려면 DB를 옮겨야 해요.
