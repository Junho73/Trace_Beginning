import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamInfo } from "@/components/ExamInfo";
import { RecordForm } from "@/components/RecordForm";
import { findExam } from "@/lib/catalog";
import { questionNumbers } from "@/lib/score";

export const metadata: Metadata = { title: "오답·미풀이 기록" };

export default async function RecordPage({ params }: PageProps<"/exams/[id]/record">) {
  const exam = findExam((await params).id);
  if (!exam) notFound();
  return (
    <div className="page">
      <h1 className="text-title2 font-semibold md:text-title1">오답과 미풀이를 기록해 주세요</h1>
      <ExamInfo exam={exam} />
      <RecordForm examId={exam.id} numbers={questionNumbers(exam)} />
    </div>
  );
}
