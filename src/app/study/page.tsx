import type { Metadata } from "next";
import { CARD, CardImage } from "@/components/CardImage";
import { SubjectPracticeForm, UniversityPracticeForm } from "@/components/PracticeForms";

export const metadata: Metadata = { title: "내 공부" };

export default function StudyPage() {
  return (
    <div className="page">
      <h1 className="mb-8 text-title2 font-semibold md:text-title1">어떤 방식으로 연습할까요?</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className={CARD}>
          <CardImage name="img_practice_school" height={232} />
          <div className="p-6 pb-8">
            <h2 className="text-title2 font-bold">학교별 연습</h2>
            <p className="mt-1 mb-4 text-label text-gray-700">목표 대학의 기출과 비슷한 문제를 풀어요.</p>
            <UniversityPracticeForm button="btn-card" />
          </div>
        </section>
        <section className={CARD}>
          <CardImage name="img_practice_subject" height={232} />
          <div className="p-6 pb-8">
            <h2 className="text-title2 font-bold">취약 영역 연습</h2>
            <p className="mt-1 mb-4 text-label text-gray-700">네 영역 중 하나를 골라 집중적으로 연습해요.</p>
            <SubjectPracticeForm button="btn-card" order={["grammar", "logic", "vocabulary", "reading"]} />
          </div>
        </section>
      </div>
    </div>
  );
}
