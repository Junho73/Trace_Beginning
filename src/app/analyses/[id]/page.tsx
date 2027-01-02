import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExamInfo } from "@/components/ExamInfo";
import { SubjectPracticeForm, UniversityPracticeForm } from "@/components/PracticeForms";
import { TypeAnalysis } from "@/components/TypeAnalysis";
import { findExam, findUniversity } from "@/lib/catalog";
import { analyzeExam, analyzeTypes, gradedOnly, keyAt, questionNumbers } from "@/lib/score";
import { getAnalysis } from "@/lib/store";
import { KEY_SOURCE, SUBJECTS, SUBJECT_LABEL } from "@/lib/types";

export const metadata: Metadata = { title: "기출 분석 결과" };

export default async function AnalysisPage({ params }: PageProps<"/analyses/[id]">) {
  const saved = getAnalysis((await params).id);
  const exam = saved && findExam(saved.examId);
  if (!saved || !exam) notFound();
  const { graded } = saved;
  const scored = graded ? gradedOnly(exam, graded.key.answers) : exam;
  const result = analyzeExam(scored, saved.wrong, saved.unsolved);
  const counts = [
    { label: "정답", value: result.correct, icon: <Image src="/img/ic_result_correct.svg" alt="" width={20} height={20} loading="eager" /> },
    { label: "미풀이", value: result.unsolved, icon: <span className="h-1 w-4 rounded bg-gray-600" /> },
    { label: "오답", value: result.wrong, icon: <Image src="/img/ic_result_wrong.svg" alt="" width={20} height={20} loading="eager" /> },
  ];
  return (
    <div className="page">
      <h1 className="text-title2 font-semibold md:text-title1">기출 분석 결과</h1>
      <ExamInfo exam={exam} />

      <section className="card mt-8 grid gap-6 p-6 md:grid-cols-[300px_1fr]">
        <div>
          <h2 className="text-title2 font-bold">채점 결과</h2>
          <p className="mt-2 text-score font-bold">
            {result.score}<span className="text-title2 font-medium text-gray-600">%</span>
          </p>
          <div className="mt-2 h-4 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-green-500" style={{ width: `${result.score}%` }} />
          </div>
          <p className="mt-2 text-caption text-gray-600">{result.total}문항 중 {result.correct}문항 정답. 배점은 반영하지 않은 정답률이에요.</p>
        </div>
        <dl className="grid grid-cols-3 gap-2 self-center">
          {counts.map((c) => (
            <div key={c.label} className="flex flex-col gap-4 md:pl-12">
              <dt className="flex items-center gap-3 text-body font-semibold"><span className="flex w-5 justify-center">{c.icon}</span>{c.label}</dt>
              <dd className="text-title1 font-bold md:text-display">{c.value}<span className="ml-1 text-body font-normal text-gray-600">문항</span></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="card mt-6 p-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-title2 font-bold">영역별 정답률</h2>
          {!result.weakest && <p className="text-caption font-medium text-gray-600">모든 영역이 정답이에요</p>}
        </div>
        <ul className="relative mt-4 grid auto-cols-fr grid-flow-col before:absolute before:inset-x-0 before:top-[130px] before:h-px before:bg-gray-100 after:absolute after:inset-x-0 after:top-[230px] after:h-px after:bg-gray-300">
          {result.subjects.map(({ subject, rate }) => {
            const weak = subject === result.weakest;
            return (
              <li key={subject} className="relative flex flex-col items-center">
                <div className="flex h-[230px] flex-col items-center justify-end">
                  <span className={`mb-1 text-title3 font-bold ${weak ? "text-pink-700" : "text-gray-700"}`}>{rate}%</span>
                  <div className={`w-14 rounded-t-lg md:w-[78px] ${weak ? "bg-pink-300" : "bg-green-200"}`} style={{ height: rate * 2 }} />
                </div>
                <span className={`mt-5 mb-3 flex items-center gap-2 text-label ${weak ? "font-bold" : ""}`}>
                  <Image src={`/img/ic_subject_${subject}.svg`} alt="" width={22} height={22} loading="eager" />{SUBJECT_LABEL[subject]}
                </span>
              </li>
            );
          })}
        </ul>
        <table className="mt-2 w-full text-center text-label">
          <caption className="sr-only">영역별 문항 수와 오답률</caption>
          <thead className="bg-gray-50 text-caption text-gray-700">
            <tr className="h-10 *:px-1 *:font-medium"><th>영역</th><th>문항</th><th>정답</th><th>오답</th><th>미풀이</th><th>오답률</th></tr>
          </thead>
          <tbody>
            {result.subjects.map((s) => (
              <tr key={s.subject} className="h-11 border-b border-gray-100">
                <th className="font-bold">{SUBJECT_LABEL[s.subject]}</th>
                <td>{s.total}</td><td>{s.correct}</td><td>{s.wrong}</td><td>{s.unsolved}</td>
                <td className="font-bold">{s.wrongRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <TypeAnalysis types={analyzeTypes(scored, saved.wrong, saved.unsolved)} />

      {graded && (
        <section className="card mt-6 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="text-title2 font-bold">문항별 내 답과 정답</h2>
            <p className="text-caption text-gray-600">채점 기준: {KEY_SOURCE[graded.key.source]}</p>
          </div>
          {graded.key.source === "trace" && (
            <p className="mt-1 text-caption text-pink-700">대학이 공개한 정답이 아니라서 실제 정답과 다를 수 있어요.</p>
          )}
          <ol className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {questionNumbers(exam).map((n, i) => {
              const picked = graded.answers[i];
              const answer = keyAt(graded.key.answers, i);
              const [label, look] =
                !answer ? ["제외", "border-gray-200 bg-white"]
                : !picked ? ["미풀이", "border-dashed border-gray-500 bg-gray-50"]
                : picked === answer ? ["정답", "border-green-500 bg-green-50"]
                : ["오답", "border-pink-500 bg-pink-50"];
              return (
                <li key={n} className={`rounded-lg border px-2 py-2 text-center text-caption ${look}`}>
                  <p className="font-bold">{n}번 {label}</p>
                  <p className="whitespace-nowrap">내 답 {picked || "–"}</p>
                  <p className="whitespace-nowrap">정답 {answer || "–"}</p>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {exam.lectureUrl && (
        <section className="mt-6 flex flex-col items-start gap-4 rounded-xl bg-green-50 p-5 md:h-20 md:flex-row md:items-center md:py-0">
          <Image src="/img/logo_ieum.svg" alt="이음편입" width={112} height={32} loading="eager" />
          <p className="flex-1 text-body font-semibold text-gray-700 md:border-l-2 md:border-green-200 md:pl-4">이번 기출의 해설을 영상으로 확인해 보세요.</p>
          <a href={exam.lectureUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-5 py-2 text-label font-bold">해설 강의 보기 ↗</a>
        </section>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="card p-6">
          <h2 className="text-title2 font-bold">학교별 연습</h2>
          <p className="mt-1 mb-5 text-label text-gray-700">목표 대학의 기출과 비슷한 문제를 풀어요.</p>
          <UniversityPracticeForm button="btn-green" initial={findUniversity(exam.universityId)?.name} />
        </section>
        <section className="card p-6">
          <h2 className="text-title2 font-bold">취약 영역 연습</h2>
          <p className="mt-1 mb-5 text-label text-gray-700">
            {result.weakest ? `정답률이 가장 낮은 ${SUBJECT_LABEL[result.weakest]} 영역을 추천해요.` : "네 영역 중 하나를 골라 집중적으로 연습해요."}
          </p>
          <SubjectPracticeForm button="btn-green" order={SUBJECTS} initial={result.weakest ?? undefined} recommended={result.weakest ?? undefined} />
        </section>
      </div>
    </div>
  );
}
