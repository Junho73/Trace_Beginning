"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Wordmark() {
  return (
    <span className="flex items-center gap-1.5 text-title2 font-semibold whitespace-nowrap">
      편입 TRACE <Image src="/img/logo_trace_symbol.svg" alt="" width={46} height={24} loading="eager" className="max-[359px]:hidden" />
    </span>
  );
}

export function Header() {
  const path = usePathname();
  const studying = path.startsWith("/study") || path.startsWith("/practices");
  const tab = (active: boolean) =>
    `border-b-2 px-2 pb-1 text-body font-bold whitespace-nowrap md:px-4 md:text-title3 ${
      active ? "border-black" : "border-transparent text-gray-500 hover:text-black"
    }`;
  return (
    <header className="relative z-30 flex h-[82px] justify-between border-b border-gray-200 bg-page px-5 print:hidden md:px-12">
      <Link href="/" className="flex items-center gap-1.5 self-center" aria-label="편입 TRACE 홈">
        <Wordmark />
        {path === "/" && (
          <span className="hidden items-center gap-1.5 text-body md:flex">
            × <Image src="/img/ic_ieum_symbol.svg" alt="이음편입" width={30} height={28} loading="eager" />
          </span>
        )}
      </Link>
      <nav className="flex items-end gap-1 md:gap-3">
        <Link href="/study" className={tab(studying)} aria-current={studying ? "page" : undefined}>내 공부</Link>
        <Link href="/" className={tab(!studying)} aria-current={studying ? undefined : "page"}>기출 분석</Link>
      </nav>
    </header>
  );
}
