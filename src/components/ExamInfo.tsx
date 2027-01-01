import Image from "next/image";
import { findUniversity } from "@/lib/catalog";
import type { Exam } from "@/lib/types";

export function UniversityLogo({ id, size }: { id: string; size: number }) {
  const university = findUniversity(id);
  return university?.logo ? (
    <Image src={university.logo} alt="" width={size} height={size} className="rounded-full mix-blend-multiply" loading="eager" />
  ) : null;
}

export function ExamInfo({ exam }: { exam: Exam }) {
  const facts = [`${exam.year}학년도`, `전형 ${exam.admission}`, exam.paper, `${exam.subjects.length}문항`];
  return (
    <ul className="mt-2 flex flex-wrap items-center gap-y-1 text-body text-gray-700">
      <li className="flex items-center gap-2 pr-4 font-medium text-black">
        <UniversityLogo id={exam.universityId} size={28} />
        {findUniversity(exam.universityId)?.name}
      </li>
      {facts.map((fact) => (
        <li key={fact} className="flex items-center pr-3 before:mr-3 before:h-5 before:w-0.5 before:bg-gray-200">{fact}</li>
      ))}
    </ul>
  );
}
