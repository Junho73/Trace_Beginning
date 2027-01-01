import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExamInfo } from "@/components/ExamInfo";
import { findExam } from "@/lib/catalog";
import { ANSWER_KEYS } from "@/lib/keys";
import { questionNumbers, subjectAt } from "@/lib/score";
import { KEY_SOURCE, SUBJECT_LABEL } from "@/lib/types";

export const metadata: Metadata = { title: "정답표" };

export default async function KeyPage({ params }: PageProps<"/exams/[id]/key">) {
  const exam = findExam((await params).id);
  const key = exam && ANSWER_KEYS[exam.id];
  if (!exam || !key) notFound();
  return (
    <div className="page">
      <h1 className="text-title2 font-semibold md:text-title1">정답표</h1>
      <ExamInfo exam={exam} />
      <p className={`mt-6 rounded-xl p-4 text-label ${key.source === "official" ? "bg-green-50 text-green-800" : "bg-pink-50 text-pink-700"}`}>
        <strong>{KEY_SOURCE[key.source]}</strong>
        {key.source === "official"
          ? " · 대학 입학처가 공개한 정답표예요."
          : " · 대학이 정답을 공개하지 않아 AI가 풀고 교차 확인한 답이에요. 실제 정답과 다를 수 있어요. 의견이 갈린 문항은 ‘미확정’으로 두고 채점하지 않아요."}
      </p>
      <ol className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-10">
        {questionNumbers(exam).map((n, i) => (
          <li key={n} className="card flex flex-col items-center py-3">
            <span className="text-caption text-gray-600">{n}번</span>
            <strong className={key.answers[i] === "0" ? "text-caption leading-[30px]" : "text-title2"}>{key.answers[i] === "0" ? "미확정" : key.answers[i]}</strong>
            <span className="text-caption text-gray-600">{SUBJECT_LABEL[subjectAt(exam.subjects, i)]}</span>
          </li>
        ))}
      </ol>
      <Link href={`/exams/${exam.id}/answer`} className="btn-green mt-6 ml-auto w-full md:w-[300px]">내 답 입력하고 채점하기</Link>
    </div>
  );
}
