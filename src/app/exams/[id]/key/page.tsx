import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExamInfo } from "@/components/ExamInfo";
import { Wordmark } from "@/components/Header";
import { findExam, findUniversity } from "@/lib/catalog";
import { answerKey, answerSheet } from "@/lib/keys";
import { keyAt, questionNumbers, subjectAt } from "@/lib/score";
import { KEY_SOURCE, QUESTION_TYPES, SUBJECT_LABEL } from "@/lib/types";

/** The title is also the file name the browser suggests when the sheet is saved as a PDF. */
export async function generateMetadata({ params }: PageProps<"/exams/[id]/key">): Promise<Metadata> {
  const exam = findExam((await params).id);
  return { title: exam ? { absolute: `${exam.year} ${findUniversity(exam.universityId)?.name} 정답지 (이음편입 X 편입 TRACE)` } : "정답지" };
}

export default async function KeyPage({ params }: PageProps<"/exams/[id]/key">) {
  const exam = findExam((await params).id);
  const key = exam && answerKey(exam.id);
  if (!exam || !key) notFound();
  return (
    <div className="page print:max-w-none print:p-0">
      <div className="mb-6 flex items-center gap-3">
        <Image src="/img/logo_ieum.svg" alt="이음편입" width={94} height={27} loading="eager" />
        <span aria-hidden>×</span>
        <span className="origin-left scale-85"><Wordmark /></span>
      </div>
      <h1 className="text-title2 font-semibold md:text-title1">정답지</h1>
      <ExamInfo exam={exam} />
      <p className={`mt-6 rounded-xl p-4 text-label print:mt-3 print:p-0 ${key.source === "official" ? "bg-green-50 text-green-800" : "bg-pink-50 text-pink-700"}`}>
        <strong>{KEY_SOURCE[key.source]}</strong>
        {key.source === "official"
          ? " · 대학 입학처가 공개한 정답표예요."
          : " · 대학이 정답을 공개하지 않아 AI가 풀고 교차 확인한 답이에요. 실제 정답과 다를 수 있어요. 의견이 갈린 문항은 ‘미확정’으로 두고 채점하지 않아요."}
      </p>
      <ol className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-8 print:mt-4 print:grid-cols-8 print:gap-1">
        {questionNumbers(exam).map((n, i) => (
          <li key={n} className="card flex break-inside-avoid flex-col items-center px-1 py-3 text-center print:border print:border-gray-200 print:py-1 print:shadow-none">
            <span className="text-caption text-gray-600">{n}번 {SUBJECT_LABEL[subjectAt(exam.subjects, i)]}</span>
            <strong className={key.answers[i] === "0" ? "text-caption leading-[30px]" : "text-title2"}>{key.answers[i] === "0" ? "미확정" : keyAt(key.answers, i)}</strong>
            <span className="text-[12px] leading-4 text-gray-600">{QUESTION_TYPES[exam.types[i]].label}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 hidden text-caption text-gray-600 print:block">
        시험 문제의 저작권은 해당 대학에 있어요. 이 정답지에는 문제와 지문이 들어 있지 않아요.
      </p>
      <div className="mt-6 flex flex-col justify-end gap-3 md:flex-row print:hidden">
        {answerSheet(exam.id) && (
          <a href={`/api/exams/${exam.id}/answer-sheet`} target="_blank" rel="noopener" className="btn-white w-full md:w-[240px]">정답지 PDF 보기 •새 탭</a>
        )}
        <Link href={`/exams/${exam.id}/answer`} className="btn-green w-full md:w-[300px]">내 답 입력하고 채점하기</Link>
      </div>
    </div>
  );
}
