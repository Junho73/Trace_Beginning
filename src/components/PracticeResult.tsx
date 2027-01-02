import Image from "next/image";
import Link from "next/link";
import { gradePractice } from "@/lib/score";
import { DONT_KNOW, SUBJECT_LABEL, type PracticeKind, type Question } from "@/lib/types";
import { RetryButton } from "./RetryButton";

const Circled = ({ n }: { n: number }) => (
  <span className="inline-flex size-5 items-center justify-center rounded-full border border-gray-600 text-[12px] leading-none">{n}</span>
);

export function PracticeResult({ kind, target, name, questions, answers }: {
  kind: PracticeKind; target: string; name: string; questions: Question[]; answers: number[];
}) {
  const result = gradePractice(questions, answers);
  return (
    <div className="page">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-title2 font-bold">{name} {questions.length}문제 · 연습 결과</h1>
        <p className="rounded-xl bg-gray-100 px-4 py-2.5 text-label font-semibold text-gray-600">답안 제출 완료 수정 불가</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 md:flex md:gap-6">
        <section className="card col-span-2 p-6 md:flex-[2]">
          <h2 className="text-title2 font-bold">채점 결과</h2>
          <div className="mt-6 flex items-end justify-between">
            <p className="text-score font-bold">{result.correct}<span className="text-gray-500">/{result.total}</span></p>
            <p className="text-label font-semibold text-gray-600">전체 문항 정답률</p>
          </div>
          <div className="mt-4 h-4 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-green-500" style={{ width: `${(result.correct / result.total) * 100}%` }} />
          </div>
        </section>
        {kind === "university" && result.subjects.map((s) => (
          <section key={s.subject} className="card p-6 md:w-[156px]">
            <Image src={`/img/ic_subject_${s.subject}.svg`} alt="" width={40} height={40} loading="eager" />
            <h3 className="mt-9 text-label">{SUBJECT_LABEL[s.subject]}</h3>
            <p className="mt-1 text-title1 leading-10 font-bold">{s.correct}<span className="text-gray-500">/{s.total}</span></p>
          </section>
        ))}
      </div>

      <h2 className="mt-12 mb-4 text-title2 font-bold">내 답과 정답 · 전체 문항 해설</h2>
      <div className="card overflow-x-auto">
        <table className="w-full text-left max-md:block max-md:*:block text-label">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr className="h-[50px] *:px-3 *:font-bold max-md:grid max-md:grid-cols-5 max-md:items-center max-md:text-center max-md:*:w-auto max-md:*:px-1">
              <th className="w-20 text-center">문항</th><th className="w-24">영역</th><th className="w-28">채점</th><th className="w-28">내 답</th><th className="w-24">정답</th><th className="max-md:sr-only">짧은 정답 해설</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, i) => (
              <tr key={row.id} className="border-t border-gray-100 align-top *:px-3 *:py-3 max-md:grid max-md:grid-cols-5 max-md:justify-items-center max-md:*:px-1">
                <td className="text-center font-bold">{i + 1}</td>
                <td>{SUBJECT_LABEL[row.subject]}</td>
                <td>
                  <Image
                    src={row.correct ? "/img/ic_result_correct.svg" : "/img/ic_result_wrong.svg"}
                    alt={row.correct ? "정답" : "오답"} width={20} height={20} loading="eager" />
                </td>
                <td>{row.picked === DONT_KNOW ? <span className="text-caption">모르겠어요</span> : <Circled n={row.picked + 1} />}</td>
                <td><Circled n={row.answer + 1} /></td>
                <td className="max-md:col-span-5 max-md:w-full max-md:!px-4 max-md:pt-0">
                  {row.explanation}
                  <details className="mt-1 text-gray-600">
                    <summary className="text-caption">문제 다시 보기</summary>
                    {row.passage && <p lang="en" className="mt-2 break-normal">{row.passage}</p>}
                    <p lang="en" className="mt-2 font-semibold break-normal text-black">{row.prompt.replaceAll("*", "")}</p>
                    <ol lang="en" className="mt-1 list-inside list-decimal">
                      {row.choices.map((c, n) => <li key={c} className={n === row.answer ? "font-bold text-green-800" : ""}>{c}</li>)}
                    </ol>
                  </details>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
        <RetryButton kind={kind} target={target} name={name} />
        <Link href="/" className="btn-green h-14">다른 기출 분석하기</Link>
      </div>
    </div>
  );
}
