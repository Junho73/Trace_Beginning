import { findExam } from "@/lib/catalog";
import { allowCreate, readJson, tooMany } from "@/lib/guard";
import { ANSWER_KEYS } from "@/lib/keys";
import { checkAnswers, checkMarks, gradeExam } from "@/lib/score";
import { createAnalysis } from "@/lib/store";

/** Takes either the user's answers, graded here, or the marks of a paper the user graded. */
export async function POST(request: Request) {
  const body = await readJson(request);
  const exam = typeof body?.examId === "string" ? findExam(body.examId) : undefined;
  if (!exam) return Response.json({ error: "unknown exam" }, { status: 404 });
  const { answers, wrong, unsolved } = body;
  if (answers === undefined) {
    const error = checkMarks(exam, wrong, unsolved);
    if (error) return Response.json({ error }, { status: 400 });
    if (!allowCreate()) return tooMany();
    return Response.json({ id: createAnalysis(exam.id, { wrong, unsolved }) }, { status: 201 });
  }
  const key = ANSWER_KEYS[exam.id];
  const error = key ? checkAnswers(exam, answers) : "this exam has no answer key";
  if (!key || error) return Response.json({ error }, { status: 400 });
  if (!allowCreate()) return tooMany();
  return Response.json({ id: createAnalysis(exam.id, gradeExam(exam, answers, key.answers), { answers, key }) }, { status: 201 });
}
