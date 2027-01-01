"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { isSubmitted, postJson } from "@/lib/client";
import { DONT_KNOW, type OpenQuestion } from "@/lib/types";
import { Popup } from "./Popup";

type Phase = "solving" | "sending" | "checking" | "unknown" | "not-received";

export function Prompt({ text }: { text: string }) {
  return text.split("*").map((part, i) => (i % 2 ? <u key={i} className="underline-offset-4">{part}</u> : part));
}

export function Solver({ id, title, label, questions }: { id: string; title: string; label: string; questions: OpenQuestion[] }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => questions.map(() => undefined));
  const [phase, setPhase] = useState<Phase>("solving");
  const question = questions[index];
  const complete = answers.every((a) => a !== undefined);

  async function check() {
    setPhase("checking");
    try {
      if (await isSubmitted(id)) router.refresh();
      else setPhase("not-received");
    } catch {
      setPhase("unknown");
    }
  }

  async function submit() {
    setPhase("sending");
    try {
      await postJson(`/api/practices/${id}/submit`, { answers });
      router.refresh();
    } catch {
      // The answers may have arrived even though the response did not.
      await check();
    }
  }

  return (
    <div className="page">
      <h1 className="text-title2 font-semibold md:text-title1">{title}</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_400px] md:gap-12">
        <section className="md:pt-2 md:pl-6" aria-live="polite">
          <p className="text-display font-bold">{index + 1}<span className="text-gray-300">/{questions.length}</span></p>
          <p className="mt-3 text-label">{question.instruction}</p>
          {question.passage && <p lang="en" className="mt-5 rounded-xl bg-white p-5 text-body leading-7 break-normal shadow-card">{question.passage}</p>}
          <h2 lang="en" className="mt-6 text-title2 font-bold break-normal"><Prompt text={question.prompt} /></h2>
          <div role="radiogroup" aria-label={`${index + 1}번 보기`} className="mt-6 flex flex-col gap-3">
            {[...question.choices, "모르겠어요."].map((choice, i) => {
              const picked = answers[index] === i;
              return (
                <label
                  key={`${question.id}-${i}`}
                  className={`flex min-h-14 cursor-pointer items-center gap-4 rounded-xl border px-4 py-3 text-body has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500 ${
                    picked ? "border-blue-500 bg-blue-50 font-bold" : "border-gray-300 bg-white hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio" name={question.id} className="sr-only" checked={picked} disabled={phase !== "solving"}
                    onChange={() => setAnswers(answers.map((a, n) => (n === index ? i : a)))}
                  />
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-label font-bold ${picked ? "border-blue-500 bg-blue-500 text-white" : "border-gray-700"}`}>
                    {i + 1}
                  </span>
                  {choice}
                </label>
              );
            })}
          </div>
          <div className="mt-6 flex justify-end gap-3">
            {index > 0 && <button className="btn-white h-14 flex-1 md:w-[152px] md:flex-none" onClick={() => setIndex(index - 1)}>이전</button>}
            {index < questions.length - 1 && (
              <button className="btn-white h-14 flex-1 md:w-[152px] md:flex-none" disabled={answers[index] === undefined} onClick={() => setIndex(index + 1)}>다음</button>
            )}
          </div>
        </section>
        <aside className="card flex flex-col p-6 md:min-h-[630px] md:self-start">
          <p className="text-label">{label} <span className="mx-1">|</span> 연습용</p>
          <h2 className="mt-4 text-title2 font-bold">문제 응답</h2>
          <ol className="mt-4 mb-8 grid grid-cols-5 gap-2">
            {answers.map((a, i) => (
              <li key={questions[i].id}>
                <button
                  onClick={() => setIndex(i)}
                  aria-current={i === index ? "step" : undefined}
                  aria-label={`${i + 1}번 ${a === undefined ? "미응답" : a === DONT_KNOW ? "모르겠어요" : "응답 완료"}`}
                  className={`flex h-12 w-full items-center justify-center gap-1 rounded border text-label font-medium aria-[current]:ring-1 aria-[current]:ring-gray-700 ${
                    a === undefined ? "border-gray-300 text-gray-500"
                    : a === DONT_KNOW ? "border-gray-300 bg-gray-100 text-gray-600"
                    : "border-blue-500 bg-blue-50 text-blue-500"
                  }`}
                >
                  {i + 1}
                  {a === DONT_KNOW ? " —" : a !== undefined && <Image src="/img/ic_check.svg" alt="" width={12} height={10} loading="eager" />}
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-auto">
            {!complete && <p className="mb-2 text-center text-caption text-gray-600">전체 문항 응답 후 답안 제출이 가능해요.</p>}
            <button className="btn h-14 w-full bg-black text-page enabled:hover:bg-gray-700 enabled:active:bg-gray-600" disabled={!complete || phase !== "solving"} onClick={submit}>
              답안 제출
            </button>
          </div>
        </aside>
      </div>
      {phase === "checking" && (
        <Popup title="제출 결과 확인 중" text="답안 제출 여부를 확인하고 있어요.">
          <Image src="/img/img_loading.svg" alt="" width={60} height={60} className="mx-auto animate-pulse" loading="eager" />
        </Popup>
      )}
      {phase === "unknown" && (
        <Popup title="접수 여부 확인 실패" text="제출 여부를 확인하지 못했어요.">
          <button className="btn-green flex-1" onClick={check}>제출 상태 확인</button>
        </Popup>
      )}
      {phase === "not-received" && (
        <Popup title="미접수 확인" text="답안이 제출되지 않았어요. 선택한 답은 그대로예요." onClose={() => setPhase("solving")}>
          <button className="btn-green flex-1" onClick={submit}>다시 제출</button>
        </Popup>
      )}
    </div>
  );
}
