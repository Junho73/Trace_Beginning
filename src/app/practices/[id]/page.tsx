import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeResult } from "@/components/PracticeResult";
import { Solver } from "@/components/Solver";
import { findUniversity } from "@/lib/catalog";
import { getPractice, hideAnswers } from "@/lib/store";
import { SUBJECT_LABEL, type Subject } from "@/lib/types";

export const metadata: Metadata = { title: "연습" };

export default async function PracticePage({ params }: PageProps<"/practices/[id]">) {
  const practice = getPractice((await params).id);
  if (!practice) notFound();
  const { id, kind, target, questions, answers } = practice;
  const name = kind === "subject" ? SUBJECT_LABEL[target as Subject] : (findUniversity(target)?.name ?? "학교별");
  if (answers) return <PracticeResult kind={kind} target={target} name={name} questions={questions} answers={answers} />;
  return (
    <Solver
      id={id}
      title={`${name} ${questions.length}문제 · 문제 풀기`}
      label={`${name} ${kind === "subject" ? "집중" : "맞춤"} 연습 · ${questions.length}문제`}
      questions={hideAnswers(questions)}
    />
  );
}
