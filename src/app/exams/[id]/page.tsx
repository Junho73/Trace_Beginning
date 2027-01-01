import Link from "next/link";
import { notFound } from "next/navigation";
import { CARD, CardImage } from "@/components/CardImage";
import { ExamInfo } from "@/components/ExamInfo";
import { findExam } from "@/lib/catalog";
import { ANSWER_KEYS } from "@/lib/keys";
import { KEY_SOURCE } from "@/lib/types";

export default async function StagePage({ params }: PageProps<"/exams/[id]">) {
  const exam = findExam((await params).id);
  if (!exam) notFound();
  const key = ANSWER_KEYS[exam.id];
  const stages = [
    { title: "아직 안 풀었어요", text: "대학 입학처에서 시험지를 열고 풀어 보세요.", image: "img_exam_paper", button: "공식 문제지 보기 •새 탭", href: exam.officialUrl },
    key
      ? { title: "아직 채점하지 않았어요", text: "내 답을 입력하면 바로 채점해 드려요.", image: "img_exam_answer", button: "답 입력하고 채점하기", href: `/exams/${exam.id}/answer` }
      : { title: "아직 채점하지 않았어요", text: "확인된 정답이 아직 없어요. 공식 게시글을 확인해 주세요.", image: "img_exam_answer", button: "공식 게시글 보기 •새 탭", href: exam.officialUrl },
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
        <p className="text-caption text-gray-600">문제지는 대학 입학처의 공식 게시글로 연결돼요. 시험 문제의 저작권은 해당 대학에 있어요.</p>
        {key && <Link href={`/exams/${exam.id}/key`} className="text-label font-semibold text-green-800 underline underline-offset-4">정답표 보기 ({KEY_SOURCE[key.source]})</Link>}
      </div>
    </div>
  );
}
