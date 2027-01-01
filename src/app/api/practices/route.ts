import { findUniversity } from "@/lib/catalog";
import { allowCreate, readJson, tooMany } from "@/lib/guard";
import { createPractice } from "@/lib/store";
import { isSubject } from "@/lib/types";

export async function POST(request: Request) {
  const body = await readJson(request);
  const { kind, target } = body ?? {};
  const valid =
    (kind === "subject" && isSubject(target)) ||
    (kind === "university" && typeof target === "string" && findUniversity(target));
  if (!valid) return Response.json({ error: "unknown practice target" }, { status: 400 });
  if (!allowCreate()) return tooMany();
  return Response.json({ id: createPractice(kind, target) }, { status: 201 });
}
