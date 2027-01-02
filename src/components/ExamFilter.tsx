"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ADMISSIONS, YEARS, resolveUniversity } from "@/lib/catalog";
import { rememberUniversity } from "@/lib/recent";
import { UniversityField } from "./UniversityField";

export function ExamFilter({ university, year, admission }: { university: string; year: string; admission: string }) {
  const router = useRouter();
  const [text, setText] = useState(university);
  const [selectedYear, setYear] = useState(year);
  const [selectedAdmission, setAdmission] = useState(admission);
  const match = resolveUniversity(text);
  const select = (filled: boolean) =>
    `h-12 w-full appearance-none rounded-lg border bg-white bg-[url(/img/ic_chevron_down.svg)] bg-[right_16px_center] bg-no-repeat px-4 text-body md:w-[212px] ${
      filled ? "border-green-500" : "border-gray-300"
    }`;
  return (
    <form
      className="mt-6 flex flex-col gap-3 rounded-xl bg-gray-100 p-5 md:h-24 md:flex-row md:items-center md:justify-center md:p-0"
      onSubmit={(e) => {
        e.preventDefault();
        if (!match) return;
        rememberUniversity(match.id);
        const query = new URLSearchParams({ university: match.id });
        if (selectedYear) query.set("year", selectedYear);
        if (selectedAdmission) query.set("admission", selectedAdmission);
        router.push(`/exams?${query}`);
      }}
    >
      <div className="md:w-[312px]">
        <UniversityField value={text} onChange={setText} tone={match ? "filled" : text.trim() ? "error" : "default"} />
      </div>
      <select aria-label="학년도" className={select(!!selectedYear)} value={selectedYear} onChange={(e) => setYear(e.target.value)}>
        <option value="">전체 학년도</option>
        {YEARS.map((y) => <option key={y} value={y}>{y}학년도</option>)}
      </select>
      <select aria-label="전형" className={select(!!selectedAdmission)} value={selectedAdmission} onChange={(e) => setAdmission(e.target.value)}>
        <option value="">전체 전형</option>
        {ADMISSIONS.map((a) => <option key={a}>{a}</option>)}
      </select>
      <button className="btn-green h-12 md:w-[154px]" disabled={!match}>기출 검색</button>
    </form>
  );
}
