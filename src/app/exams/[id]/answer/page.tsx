import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnswerForm } from "@/components/AnswerForm";
import { ExamInfo } from "@/components/ExamInfo";
import { findExam } from "@/lib/catalog";
import { answerKey } from "@/lib/keys";
import { choicesAt, questionNumbers } from "@/lib/score";
import { KEY_SOURCE } from "@/lib/types";

export const metadata: Metadata = { title: "내 답 입력" };

export default async function AnswerPage({ params }: PageProps<"/exams/[id]/answer">) {
  const exam = findExam((await params).id);
  const key = exam && answerKey(exam.id);
  if (!exam || !key) notFound();
  return (
    <div className="page">
      <h1 className="text-title2 font-semibold md:text-title1">내 답을 입력해 주세요</h1>
      <ExamInfo exam={exam} />
      <p className="mt-3 text-caption text-gray-600">채점 기준: {KEY_SOURCE[key.source]}</p>
      <AnswerForm examId={exam.id} questions={questionNumbers(exam).map((n, i) => ({ n, choices: choicesAt(exam, i) }))} />
    </div>
  );
}
