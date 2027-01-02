"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { postJson } from "@/lib/client";
import { Popup } from "./Popup";

export function AnswerForm({ examId, questions }: { examId: string; questions: { n: number; choices: number }[] }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<number[]>(() => questions.map(() => 0));
  const [state, setState] = useState<"idle" | "confirm" | "sending" | "failed">("idle");
  const blank = answers.filter((a) => !a).length;

  const set = (index: number, answer: number) => setAnswers(answers.map((a, k) => (k === index ? answer : a)));

  async function grade() {
    setState("sending");
    try {
      const { id } = await postJson<{ id: string }>("/api/analyses", { examId, answers });
      router.push(`/analyses/${id}`);
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <section className="card mt-8 p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-title3 font-bold md:text-title2">내 답 입력</h2>
          <p className="text-caption text-gray-600">다시 누르면 선택이 풀려요. 비워 둔 문항은 미풀이로 처리돼요.</p>
        </div>
        <ol className="grid gap-x-10 md:grid-flow-col md:grid-cols-2 md:grid-rows-(--rows)" style={{ "--rows": `repeat(${Math.ceil(questions.length / 2)}, auto)` } as React.CSSProperties}>
          {questions.map(({ n, choices }, i) => (
            <li key={n} role="group" aria-label={`${n}번`} className="flex items-center justify-between gap-1 border-b border-gray-100 py-2">
              <span className="w-7 shrink-0 text-label font-bold">{n}</span>
              {choices > 5 ? (
                <select
                  disabled={state === "sending"}
                  aria-label={`${n}번 답`}
                  value={answers[i]}
                  onChange={(e) => set(i, Number(e.target.value))}
                  className={`h-11 w-40 rounded-lg border bg-white px-3 text-label ${answers[i] ? "border-blue-500 font-bold" : "border-gray-300 text-gray-600"}`}
                >
                  <option value={0}>선택 안 함</option>
                  {Array.from({ length: choices }, (_, c) => <option key={c} value={c + 1}>{c + 1}번 보기</option>)}
                </select>
              ) : Array.from({ length: choices }, (_, c) => c + 1).map((choice) => (
                <button
                  key={choice}
                  disabled={state === "sending"}
                  aria-label={`${n}번 답 ${choice}`}
                  aria-pressed={answers[i] === choice}
                  onClick={() => set(i, answers[i] === choice ? 0 : choice)}
                  className="size-10 shrink-0 sm:size-11 rounded-full border border-gray-300 bg-white text-label font-medium text-gray-700 hover:bg-gray-50 aria-pressed:border-blue-500 aria-pressed:bg-blue-500 aria-pressed:font-bold aria-pressed:text-white"
                >
                  {choice}
                </button>
              ))}
            </li>
          ))}
        </ol>
      </section>
      <button
        className="btn-green mt-6 ml-auto w-full md:w-[300px]"
        disabled={state === "sending" || blank === questions.length}
        onClick={() => (blank ? setState("confirm") : grade())}
      >
        {questions.length}문항 채점하기
      </button>
      {state === "confirm" && (
        <Popup title={`${blank}문항이 비어 있어요`} text="비워 둔 문항은 미풀이로 처리돼요. 이대로 채점할까요?" onClose={() => setState("idle")}>
          <button className="btn-gray flex-1 px-2" onClick={() => setState("idle")}>계속 입력</button>
          <button className="btn-green flex-1 px-2" onClick={grade}>채점하기</button>
        </Popup>
      )}
      {state === "failed" && (
        <Popup title="채점하지 못했어요" text={"입력한 답은 그대로 남아 있어요.\n잠시 후 다시 시도해 주세요."} onClose={() => setState("idle")}>
          <button className="btn-green flex-1" onClick={grade}>다시 시도</button>
        </Popup>
      )}
    </>
  );
}
