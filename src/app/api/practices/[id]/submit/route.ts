import { readJson } from "@/lib/guard";
import { getPractice, submitPractice } from "@/lib/store";
import { DONT_KNOW } from "@/lib/types";

export async function POST(request: Request, { params }: RouteContext<"/api/practices/[id]/submit">) {
  const { id } = await params;
  const practice = getPractice(id);
  if (!practice) return Response.json({ error: "not found" }, { status: 404 });
  const answers = (await readJson(request))?.answers;
  const valid =
    Array.isArray(answers) &&
    answers.length === practice.questions.length &&
    answers.every((a) => Number.isInteger(a) && a >= 0 && a <= DONT_KNOW);
  if (!valid) return Response.json({ error: "every question needs an answer" }, { status: 400 });
  submitPractice(id, answers);
  return Response.json({ submitted: true });
}
