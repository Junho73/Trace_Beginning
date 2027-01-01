import { getPractice, hideAnswers } from "@/lib/store";

export async function GET(_request: Request, { params }: RouteContext<"/api/practices/[id]">) {
  const practice = getPractice((await params).id);
  if (!practice) return Response.json({ error: "not found" }, { status: 404 });
  const { id, kind, target, questions, answers } = practice;
  return Response.json({ id, kind, target, submitted: answers !== null, questions: hideAnswers(questions) });
}
