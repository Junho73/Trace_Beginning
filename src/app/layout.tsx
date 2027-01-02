import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: { default: "편입 TRACE", template: "%s | 편입 TRACE" },
  description: "편입 영어 기출을 채점하고 약한 영역을 찾아 바로 연습해 보세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <p className="flex h-(--notice) items-center justify-center bg-green-50 px-4 text-center text-[13px] leading-[18px] font-medium text-green-800 print:hidden">
          <span><span className="inline-block">해당 사이트는 초기 배포판입니다.</span> <span className="inline-block">정식 배포는 1월 16일입니다.</span></span>
        </p>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
