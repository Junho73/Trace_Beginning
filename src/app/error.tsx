"use client";

import { EmptyState } from "@/components/EmptyState";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="page flex flex-col items-center gap-8">
      <EmptyState title="화면을 불러오지 못했어요" text="잠시 후 다시 시도해 주세요." />
      <button className="btn-green w-60" onClick={reset}>다시 시도</button>
    </div>
  );
}
