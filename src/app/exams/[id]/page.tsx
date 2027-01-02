import Link from "next/link";
import { notFound } from "next/navigation";
import { CARD, CardImage } from "@/components/CardImage";
import { ExamInfo } from "@/components/ExamInfo";
import { findExam } from "@/lib/catalog";
import { answerKey, answerSheet } from "@/lib/keys";
import { KEY_SOURCE } from "@/lib/types";

export default async function StagePage({ params }: PageProps<"/exams/[id]">) {
  const exam = findExam((await params).id);
  if (!exam) notFound();
  const key = answerKey(exam.id);
  const stages = [
    exam.officialUrl
      ? { title: "아직 안 풀었어요", text: "대학 입학처에서 시험지를 열고 풀어 보세요.", image: "img_exam_paper", button: "공식 문제지 보기 •새 탭", href: exam.officialUrl }
      : { title: "아직 안 풀었어요", text: "공개된 시험지를 찾지 못했어요. 비슷한 문제로 먼저 연습해 보세요.", image: "img_exam_paper", button: "비슷한 문제 풀기", href: "/study" },
    key
      ? { title: "아직 채점하지 않았어요", text: "내 답을 입력하면 바로 채점해 드려요.", image: "img_exam_answer", button: "답 입력하고 채점하기", href: `/exams/${exam.id}/answer` }
      : { title: "아직 채점하지 않았어요", text: "확인된 정답이 아직 없어요. 가지고 있는 정답으로 채점해 주세요.", image: "img_exam_answer", button: "직접 기록하기", href: `/exams/${exam.id}/record` },
    { title: "채점까지 마쳤어요", text: "오답과 미풀이 문항을 기록해 보세요.", image: "img_exam_paper", button: "오답•미풀이 기록하기", href: `/exams/${exam.id}/record` },
  ];
  return (
    <div className="page">
      <h1 className="text-title2 font-semibold md:text-title1">기출문제를 어디까지 풀었나요?</h1>
      <ExamInfo exam={exam} />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {stages.map((s) => (
          <section key={s.title} className={CARD}>
            <CardImage name={s.image} height={192} />
            <div className="p-6 pb-8">
              <h2 className="text-title3 font-bold md:text-[20px]">{s.title}</h2>
              <p className="mt-1 mb-5 text-label text-gray-700">{s.text}</p>
              <Link href={s.href} className="btn-card px-2" {...(s.href === exam.officialUrl && { target: "_blank", rel: "noopener noreferrer" })}>
                {s.button}
              </Link>
            </div>
          </section>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-caption text-gray-600">정답지는 이음편입과 편입 TRACE가 함께 제공해요. 시험 문제의 저작권은 해당 대학에 있어요.</p>
        {key && (
          <p className="flex flex-wrap gap-x-5 gap-y-2 text-label font-semibold text-green-800 *:underline *:underline-offset-4">
            <Link href={`/exams/${exam.id}/key`}>정답지 보기 ({KEY_SOURCE[key.source]})</Link>
            {answerSheet(exam.id) && <a href={`/api/exams/${exam.id}/answer-sheet`} target="_blank" rel="noopener">정답지 PDF 보기 •새 탭</a>}
          </p>
        )}
      </div>
    </div>
  );
}
