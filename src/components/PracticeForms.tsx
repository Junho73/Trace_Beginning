"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { resolveUniversity } from "@/lib/catalog";
import { postJson } from "@/lib/client";
import { SUBJECT_LABEL, type PracticeKind, type Subject } from "@/lib/types";
import { Popup } from "./Popup";
import { rememberUniversity } from "@/lib/recent";
import { Preparing } from "./Preparing";
import { UniversityField } from "./UniversityField";

type Request = { kind: PracticeKind; target: string; name: string };

/** Creates a practice set and opens it. `view` covers the waiting and failure screens. */
export function useStartPractice() {
  const router = useRouter();
  const [request, setRequest] = useState<Request | null>(null);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);

  async function start(next: Request) {
    if (busy.current) return;
    busy.current = true;
    // The waiting screen starts below the header, so the header has to be in view.
    window.scrollTo(0, 0);
    setRequest(next);
    setFailed(false);
    try {
      const { id } = await postJson<{ id: string }>("/api/practices", { kind: next.kind, target: next.target });
      router.push(`/practices/${id}`);
    } catch {
      busy.current = false;
      setFailed(true);
    }
  }

  const school = request?.kind === "university";
  const view = request && (
    <>
      {!failed && (
        <Preparing
          info={school ? `${request.name} 맞춤 연습` : `${request.name} 영역 집중 연습`}
          title={school ? "학교별 10문제 준비 중" : `${request.name} 5문제 준비 중`}
        />
      )}
      {failed && (
        <Popup
          title="시험지를 준비하지 못했어요"
          text={`선택한 ${request.name} ${school ? "조건" : "영역"}은 그대로 유지돼요.\n잠시 후 다시 시도해 주세요.`}
          onClose={() => setRequest(null)}
        >
          <button className="btn-green flex-1" onClick={() => start(request)}>다시 시도</button>
        </Popup>
      )}
    </>
  );
  return { start, view };
}

type Look = { button: "btn-green" | "btn-card" };

export function UniversityPracticeForm({ initial = "", button }: Look & { initial?: string }) {
  const [text, setText] = useState(initial);
  const [invalid, setInvalid] = useState(false);
  const { start, view } = useStartPractice();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const university = resolveUniversity(text);
        if (university) {
          rememberUniversity(university.id);
          start({ kind: "university", target: university.id, name: university.name });
        }
        else {
          setInvalid(true);
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
    >
      <UniversityField
        placement="up"
        value={text}
        onChange={(value) => { setText(value); setInvalid(false); }}
        tone={invalid ? "error" : "default"}
        message={invalid ? "대학명을 다시 입력해 주세요" : undefined}
      />
      <button className={`${button} mt-5 w-full`}>10문제 풀기</button>
      {view}
    </form>
  );
}

export function SubjectPracticeForm({ order, initial, recommended, button }: Look & {
  order: readonly Subject[];
  initial?: Subject;
  recommended?: Subject;
}) {
  const [subject, setSubject] = useState(initial);
  const { start, view } = useStartPractice();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (subject) start({ kind: "subject", target: subject, name: SUBJECT_LABEL[subject] });
      }}
    >
      <fieldset className="flex min-h-12 min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <legend className="sr-only">연습할 영역</legend>
        {order.map((s) => (
          <label key={s} className="flex cursor-pointer items-center gap-2 py-2 text-label has-checked:font-bold">
            <input
              type="radio" name="subject" checked={subject === s} onChange={() => setSubject(s)}
              className="size-[18px] appearance-none rounded-full border-[1.5px] border-gray-600 checked:border-green-500 checked:bg-green-500 checked:bg-clip-content checked:p-[3px]"
            />
            {SUBJECT_LABEL[s]}
            {recommended === s && <span className="rounded bg-green-50 px-1.5 text-caption font-medium text-green-800">추천</span>}
          </label>
        ))}
      </fieldset>
      <button className={`${button} mt-5 w-full`} disabled={!subject}>
        {subject ? `${SUBJECT_LABEL[subject]} 5문제 풀기` : "연습할 영역을 골라 주세요"}
      </button>
      {view}
    </form>
  );
}
