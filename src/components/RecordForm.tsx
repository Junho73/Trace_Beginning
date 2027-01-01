"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { postJson } from "@/lib/client";
import { Popup } from "./Popup";

type Mark = "wrong" | "unsolved";
const MARKS: { mark: Mark; label: string; icon: string; on: string }[] = [
  { mark: "wrong", label: "오답", icon: "bg-pink-500", on: "border-pink-500 bg-pink-50 text-pink-700 font-bold" },
  { mark: "unsolved", label: "미풀이", icon: "border border-dashed border-gray-600", on: "border-gray-500 bg-white font-bold" },
];

export function RecordForm({ examId, count }: { examId: string; count: number }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mark>("wrong");
  const [marks, setMarks] = useState<Record<number, Mark | undefined>>({});
  const [state, setState] = useState<"idle" | "confirm" | "sending" | "failed">("idle");
  const numbers = Array.from({ length: count }, (_, i) => i + 1);
  const having = (mark: Mark) => numbers.filter((n) => marks[n] === mark);

  async function grade() {
    setState("sending");
    try {
      const { id } = await postJson<{ id: string }>("/api/analyses", { examId, wrong: having("wrong"), unsolved: having("unsolved") });
      router.push(`/analyses/${id}`);
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <section className="card mt-8 p-5 md:p-6">
        <h2 className="text-title3 font-bold md:text-title2">문항 번호표</h2>
        <div className="my-5 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="표시할 유형" className="flex rounded-lg bg-gray-50 p-1">
            {MARKS.map((m) => (
              <button
                key={m.mark}
                aria-pressed={mode === m.mark}
                onClick={() => setMode(m.mark)}
                className={`flex h-10 w-32 items-center justify-center gap-2.5 rounded-lg border text-body ${mode === m.mark ? m.on : "border-transparent text-gray-600"}`}
              >
                <span className={`size-4 rounded ${m.icon}`} /> {m.label}
              </button>
            ))}
          </div>
          <p className="text-caption text-gray-600">선택하지 않은 문항은 정답으로 처리돼요.</p>
        </div>
        <div className="grid grid-cols-5 gap-2 md:grid-cols-10">
          {numbers.map((n) => {
            const mark = marks[n];
            return (
              <button
                key={n}
                disabled={state === "sending"}
                aria-label={`${n}번 ${mark ? MARKS.find((m) => m.mark === mark)!.label : "정답"}`}
                aria-pressed={!!mark}
                onClick={() => setMarks({ ...marks, [n]: mark === mode ? undefined : mode })}
                className={`h-[60px] rounded-lg border text-label font-bold ${
                  mark === "wrong" ? "border-pink-500 bg-pink-50 text-pink-700"
                  : mark === "unsolved" ? "border-dashed border-gray-500 bg-gray-100 text-gray-700"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </section>
      <button
        className="btn-green mt-6 ml-auto w-full md:w-[300px]"
        disabled={state === "sending"}
        onClick={() => (numbers.some((n) => marks[n]) ? grade() : setState("confirm"))}
      >
        {count}문항 채점하기
      </button>
      {state === "confirm" && (
        <Popup title="전부 맞았나요?" text={`선택한 문항이 없어 ${count}문항 모두 정답으로 처리돼요.`} onClose={() => setState("idle")}>
          <button className="btn-gray w-[150px]" onClick={() => setState("idle")}>취소</button>
          <button className="btn-green flex-1 px-2" onClick={grade}>{count}문항 채점하기</button>
        </Popup>
      )}
      {state === "failed" && (
        <Popup
          title="기출 분석 결과를 불러오지 못했어요"
          text={"선택한 오답과 미풀이 번호는 그대로 남아 있어요.\n잠시 후 다시 시도해 주세요."}
          onClose={() => setState("idle")}
        >
          <button className="btn-green flex-1" onClick={grade}>다시 시도</button>
        </Popup>
      )}
    </>
  );
}
