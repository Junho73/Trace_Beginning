import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { pdfPath } from "@/lib/files";

type Context = RouteContext<"/api/exams/[id]/files/[kind]">;

const MAX_BYTES = 30 * 1024 * 1024;
const notFound = () => Response.json({ error: "file not registered" }, { status: 404 });

async function locate({ params }: Context) {
  const { id, kind } = await params;
  return pdfPath(id, kind);
}

export async function HEAD(_request: Request, context: Context) {
  const file = await locate(context);
  const found = file && (await stat(file).catch(() => null));
  return new Response(null, { status: found ? 200 : 404 });
}

export async function GET(_request: Request, context: Context) {
  const file = await locate(context);
  const body = file && (await readFile(file).catch(() => null));
  if (!body) return notFound();
  return new Response(new Uint8Array(body), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": "inline", "X-Content-Type-Options": "nosniff" },
  });
}

function isAdmin(request: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return false;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(request.headers.get("authorization") ?? ""), hash(`Bearer ${token}`));
}

/** Upload only papers the team is allowed to distribute. */
export async function PUT(request: Request, context: Context) {
  if (!isAdmin(request)) return Response.json({ error: "unauthorized" }, { status: 401 });
  const file = await locate(context);
  if (!file) return notFound();
  if (Number(request.headers.get("content-length") ?? Infinity) > MAX_BYTES) {
    return Response.json({ error: "file is larger than 30MB or has no length" }, { status: 413 });
  }
  const body = Buffer.from(await request.arrayBuffer());
  if (!body.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    return Response.json({ error: "not a PDF" }, { status: 415 });
  }
  await mkdir(path.dirname(file), { recursive: true });
  // Readers never see a half-written file, and two uploads never share one.
  const draft = `${file}.${randomUUID()}.tmp`;
  await writeFile(draft, body);
  await rename(draft, file);
  return Response.json({ bytes: body.length });
}
