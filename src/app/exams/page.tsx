import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { UniversityLogo } from "@/components/ExamInfo";
import { ExamFilter } from "@/components/ExamFilter";
import { EXAMS, findUniversity } from "@/lib/catalog";

export const metadata: Metadata = { title: "기출문제 찾기" };

export default async function ExamsPage({ searchParams }: PageProps<"/exams">) {
  const query = await searchParams;
  const one = (key: string) => (typeof query[key] === "string" ? query[key] : "");
  const university = findUniversity(one("university"));
  if (!university) redirect("/");
  const year = one("year");
  const admission = one("admission");
  const exams = EXAMS.filter(
    (e) => e.universityId === university.id && (!year || String(e.year) === year) && (!admission || e.admission === "구분 없음" || e.admission === admission),
  );
  return (
    <div className="page">
      <h1 className="flex items-center gap-3 text-title2 font-semibold md:text-title1">
        <UniversityLogo id={university.id} size={56} />
        {university.name} 기출문제
      </h1>
      <ExamFilter key={`${university.id}-${year}-${admission}`} university={university.name} year={year} admission={admission} />
      <h2 className="mt-12 mb-4 text-title3 font-bold md:text-title2">
        검색 결과 {exams.length > 0 && <span className="text-green-800">{exams.length}건</span>}
      </h2>
      {exams.length ? (
        <div>
          <table className="w-full bg-white text-left text-body">
            <thead className="border-b border-gray-300 bg-gray-50 text-caption text-gray-700">
              <tr className="h-12 *:px-2 *:font-medium sm:*:px-4 md:*:px-8">
                <th>학년도</th><th className="max-sm:hidden">전형</th><th>과목 및 유형</th><th className="max-sm:hidden">문항 수</th><th className="relative"><span className="sr-only">선택</span></th>
              </tr>
            </thead>
            <tbody>
              {exams.map((e) => (
                <tr key={e.id} className="h-16 border-b border-gray-200 *:px-2 *:py-2 sm:*:px-4 md:*:px-8">
                  <td className="font-bold">{e.year}학년도</td>
                  <td className="max-sm:hidden">{e.admission}</td>
                  <td>{e.paper}<span className="block text-caption text-gray-600 sm:hidden">전형 {e.admission} · {e.subjects.length}문항</span></td>
                  <td className="max-sm:hidden">{e.subjects.length}문항</td>
                  <td>
                    <Link
                      href={`/exams/${e.id}`}
                      aria-label={`${e.year}학년도 ${e.admission} ${e.paper} 선택`}
                      className="flex h-10 w-16 items-center sm:w-20 justify-center rounded-lg border border-transparent bg-gray-100 text-label font-medium text-gray-600 hover:bg-green-50 hover:text-green-800 active:border-green-500"
                    >
                      선택
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="검색 결과가 없습니다"
          text={year || admission ? "다른 검색어를 입력하거나 학년도·전형 필터를 변경해 주세요." : "이 대학의 영어 기출은 아직 준비하지 못했어요."}
        />
      )}
      <p className="mt-6 text-caption text-gray-600">최근 4개년 인문계 영어 시험이에요. 확인하지 못한 학년도는 빠져 있어요. 전형이 ‘구분 없음’이면 시험지에 일반·학사 구분이 없는 시험이에요.</p>
    </div>
  );
}
