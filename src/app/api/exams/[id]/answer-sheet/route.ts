import { readFile } from "node:fs/promises";
import { findExam, findUniversity } from "@/lib/catalog";
import { answerSheet } from "@/lib/keys";

/** Streams our own answer sheet. The PDFs are kept on the server, not in the repository. */
export async function GET(_: Request, { params }: RouteContext<"/api/exams/[id]/answer-sheet">) {
  const exam = findExam((await params).id);
  const file = exam && answerSheet(exam.id);
  if (!exam || !file) return Response.json({ error: "no answer sheet" }, { status: 404 });
  const name = `${exam.year} ${findUniversity(exam.universityId)?.name} 정답지 (이음편입 X 편입 TRACE).pdf`;
  return new Response(await readFile(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${exam.id}.pdf"; filename*=UTF-8''${encodeURIComponent(name).replace(/[()]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`,
      "Cache-Control": "no-cache",
    },
  });
}
