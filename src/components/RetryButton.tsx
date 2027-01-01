"use client";

import type { PracticeKind } from "@/lib/types";
import { useStartPractice } from "./PracticeForms";

export function RetryButton(props: { kind: PracticeKind; target: string; name: string }) {
  const { start, view } = useStartPractice();
  return (
    <>
      <button className="btn-white h-14" onClick={() => start(props)}>다시 연습하기</button>
      {view}
    </>
  );
}
