import { findExam } from "@/lib/catalog";
import { allowCreate, readJson, tooMany } from "@/lib/guard";
import { checkMarks } from "@/lib/score";
import { createAnalysis } from "@/lib/store";

export async function POST(request: Request) {
  const body = await readJson(request);
  const exam = typeof body?.examId === "string" ? findExam(body.examId) : undefined;
  if (!exam) return Response.json({ error: "unknown exam" }, { status: 404 });
  const error = checkMarks(exam.questionCount, body.wrong, body.unsolved);
  if (error) return Response.json({ error }, { status: 400 });
  if (!allowCreate()) return tooMany();
  return Response.json({ id: createAnalysis(exam.id, body.wrong, body.unsolved) }, { status: 201 });
}
