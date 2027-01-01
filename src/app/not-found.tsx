import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";

export default function NotFound() {
  return (
    <div className="page flex flex-col items-center gap-8">
      <EmptyState title="페이지를 찾을 수 없어요" text="주소가 바뀌었거나 사라진 페이지예요." />
      <Link href="/" className="btn-green w-60">처음으로</Link>
    </div>
  );
}
