# 편입 TRACE

편입 영어 기출을 채점하고, 약한 영역을 찾아 바로 연습하는 웹 서비스예요. 초기 사용자를 만나기 위한 빠른 배포판입니다.

## 실행

Node 24 이상과 pnpm이 필요해요.

```bash
pnpm install
pnpm dev        # http://localhost:3100
```

검사: `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`

배포용 실행:

```bash
docker compose up -d --build
```

기본 설정은 서버 안에서만 접속돼요. 공개하려면 HTTPS를 제공하는 터널이나 리버스 프록시를 앞에 두세요.

## 화면

| 주소 | 화면 |
|---|---|
| `/` | 대학 찾기 |
| `/exams?university=korea` | 기출 목록과 필터 |
| `/exams/:id` | 풀이 단계 선택 |
| `/exams/:id/files/:kind` | 문제지(`paper`), 정답지(`answer`) 열기 |
| `/exams/:id/record` | 오답·미풀이 기록 |
| `/analyses/:id` | 기출 분석 결과 |
| `/study` | 내 공부 |
| `/practices/:id` | 문제 풀기, 제출 후에는 결과 |

## API

| 요청 | 본문 | 응답 |
|---|---|---|
| `POST /api/analyses` | `{ examId, wrong: number[], unsolved: number[] }` | `201 { id }` |
| `POST /api/practices` | `{ kind: "university" \| "subject", target }` | `201 { id }` |
| `GET /api/practices/:id` | | 문제와 제출 여부. 정답은 포함하지 않아요 |
| `POST /api/practices/:id/submit` | `{ answers: number[] }` (0~3 보기, 4 모르겠어요) | `{ submitted: true }`. 첫 제출만 저장돼요 |
| `GET /api/exams/:id/files/:kind` | | PDF |
| `PUT /api/exams/:id/files/:kind` | PDF 파일 | `Authorization: Bearer $ADMIN_TOKEN` 필요 |
| `GET /api/health` | | `{ status: "ok" }` |

## 데이터

- **시험 목록**은 `src/lib/catalog.ts`에 있어요. 지금 값은 디자인 시안의 **예시**라서 공개 전에 실제 학년도, 전형, 문항 수, 영역 구간으로 바꿔야 해요. `lectureUrl`을 넣으면 해설 강의 배너가 보여요.
- **연습문제**는 `src/lib/questions.ts`에 있어요. 모두 새로 쓴 문제이고 기출을 옮기거나 고쳐 쓰지 않았어요. `choices`의 첫 번째가 정답이며 출제할 때 순서를 섞어요.
- **채점 기록과 PDF**는 `DATA_DIR`(기본 `./data`)에 저장되고 Git에 올라가지 않아요.

## PDF 올리기

이 저장소는 공개 상태예요. **PDF를 커밋하지 말고**, 배포 허락을 확인한 파일만 서버에 올려 주세요.

```bash
curl -T paper.pdf -H "Authorization: Bearer $ADMIN_TOKEN" \
  http://localhost:3100/api/exams/korea-2026-a/files/paper
```
