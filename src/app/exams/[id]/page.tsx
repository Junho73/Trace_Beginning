import Link from "next/link";
import { notFound } from "next/navigation";
import { CARD, CardImage } from "@/components/CardImage";
import { ExamInfo } from "@/components/ExamInfo";
import { findExam } from "@/lib/catalog";

export default async function StagePage({ params }: PageProps<"/exams/[id]">) {
  const exam = findExam((await params).id);
  if (!exam) notFound();
  const stages = [
    { title: "아직 안 풀었어요", text: "시험지를 열고 문제를 풀어 보세요.", image: "img_exam_paper", button: "문제지 PDF 보기 •새 탭", href: "files/paper" },
    { title: "아직 채점하지 않았어요", text: "네이버에서 정답을 찾아 채점해 보세요.", image: "img_exam_answer", button: "정답지 PDF 보기", href: "files/answer" },
    { title: "채점까지 마쳤어요", text: "오답과 미풀이 문항을 기록해 보세요.", image: "img_exam_paper", button: "오답•미풀이 기록하기", href: "record" },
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
              <Link href={`/exams/${exam.id}/${s.href}`} className="btn-card px-2" {...(s.href.startsWith("files") && { target: "_blank", prefetch: false })}>
                {s.button}
              </Link>
            </div>
          </section>
        ))}
      </div>
      <p className="mt-6 text-caption text-gray-600">기출문제·정답지는 이음편입 학원과의 제휴를 통해 제공됩니다.</p>
    </div>
  );
}
