"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { resolveUniversity } from "@/lib/catalog";
import { rememberUniversity } from "@/lib/recent";
import { UniversityField } from "./UniversityField";

export function HomeSearch() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [failed, setFailed] = useState(false);
  const open = (id: string) => {
    rememberUniversity(id);
    router.push(`/exams?university=${id}`);
  };
  return (
    <form
      className="w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const university = resolveUniversity(text);
        if (university) open(university.id);
        else {
          setFailed(true);
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
    >
      <UniversityField
        look="pill"
        value={text}
        onChange={(value) => { setText(value); setFailed(false); }}
        onPick={open}
        tone={failed ? "error" : "default"}
        message={failed ? "대학명을 다시 입력해 주세요" : undefined}
      />
    </form>
  );
}
