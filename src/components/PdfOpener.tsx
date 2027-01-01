"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Popup } from "./Popup";
import { Preparing } from "./Preparing";

export function PdfOpener({ examId, kind, label, info }: { examId: string; kind: string; label: string; info: string }) {
  const [attempt, setAttempt] = useState(0);
  const [failure, setFailure] = useState<"missing" | "error" | null>(null);

  useEffect(() => {
    const url = `/api/exams/${examId}/files/${kind}`;
    const controller = new AbortController();
    fetch(url, { method: "HEAD", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10_000)]) })
      .then((res) => {
        if (res.ok) window.location.replace(url);
        else setFailure(res.status === 404 ? "missing" : "error");
      })
      .catch(() => { if (!controller.signal.aborted) setFailure("error"); });
    return () => controller.abort();
  }, [examId, kind, attempt]);

  return (
    <>
      <Preparing info={info} title={`${label} 준비 중`} />
      {failure && (
        <Popup
          title="PDF 열기 실패"
          text={failure === "missing" ? `이 기출의 ${label}는 아직 준비하고 있어요.` : "파일을 열 수 없어요. 잠시 후 다시 시도해 주세요."}
        >
          <Link href={`/exams/${examId}`} className="btn-gray flex-1">돌아가기</Link>
          {failure === "error" && (
            <button className="btn-green flex-1" onClick={() => { setFailure(null); setAttempt((n) => n + 1); }}>다시 시도</button>
          )}
        </Popup>
      )}
    </>
  );
}
