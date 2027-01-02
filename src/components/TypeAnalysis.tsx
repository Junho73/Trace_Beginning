import type { analyzeTypes } from "@/lib/score";
import { SUBJECT_LABEL } from "@/lib/types";

/** Correct answers by question type, weakest first. */
export function TypeAnalysis({ types }: { types: ReturnType<typeof analyzeTypes> }) {
  const weak = types.filter((t) => t.correct < t.total).slice(0, 2);
  return (
    <section className="card mt-6 p-6">
      <h2 className="text-title2 font-bold">유형별 분석</h2>
      <p className="mt-1 text-label text-gray-700">
        {weak.length ? <>먼저 복습할 유형은 <strong>{weak.map((t) => t.label).join(", ")}</strong>이에요.</> : "모든 유형을 맞혔어요."}
      </p>
      <ul className="mt-5 grid gap-x-10 gap-y-5 md:grid-cols-2">
        {types.map((t) => {
          const low = weak.includes(t);
          return (
            <li key={t.type}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-label font-bold">{t.label} <span className="text-caption font-normal text-gray-600">{SUBJECT_LABEL[t.subject]}</span></p>
                <p className={`shrink-0 text-label font-bold ${low ? "text-pink-700" : "text-gray-700"}`}>{t.rate}% <span className="text-caption font-normal text-gray-600">{t.correct}/{t.total}</span></p>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                <div className={`h-full rounded-full ${low ? "bg-pink-300" : "bg-green-500"}`} style={{ width: `${t.rate}%` }} />
              </div>
              {t.missed.length + t.blank.length > 0 && (
                <p className="mt-1.5 text-caption text-gray-600">
                  {[t.missed.length && `오답 ${t.missed.join(", ")}번`, t.blank.length && `미풀이 ${t.blank.join(", ")}번`].filter(Boolean).join(" · ")}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
