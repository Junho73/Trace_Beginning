import { notFound } from "next/navigation";
import { PdfOpener } from "@/components/PdfOpener";
import { findExam, findUniversity } from "@/lib/catalog";
import { FILE_KINDS, pdfPath, type FileKind } from "@/lib/files";

export default async function FilePage({ params }: PageProps<"/exams/[id]/files/[kind]">) {
  const { id, kind } = await params;
  const exam = findExam(id);
  if (!exam || !pdfPath(id, kind)) notFound();
  const info = `${exam.year}학년도 ${findUniversity(exam.universityId)?.name} · ${exam.admission} ${exam.paper}`;
  return <PdfOpener examId={id} kind={kind} label={FILE_KINDS[kind as FileKind]} info={info} />;
}
