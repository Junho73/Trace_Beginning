import path from "node:path";
import { findExam } from "./catalog.ts";
import { DATA_DIR } from "./db.ts";

export const FILE_KINDS = { paper: "문제지", answer: "정답지" } as const;
export type FileKind = keyof typeof FILE_KINDS;

/** Returns null unless both parts are known, so a URL can never name another path. */
export function pdfPath(examId: string, kind: string) {
  if (!findExam(examId) || !Object.hasOwn(FILE_KINDS, kind)) return null;
  return path.join(DATA_DIR, "pdfs", `${examId}-${kind}.pdf`);
}
