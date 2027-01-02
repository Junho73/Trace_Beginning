import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Header";
import { HomeSearch } from "@/components/HomeSearch";

export default function Home() {
  return (
    <div className="relative flex h-[calc(100dvh-var(--top))] min-h-[700px] flex-col items-center overflow-hidden px-5 pt-20 md:pt-[140px] [@media(height<=500px)]:pt-6">
      <Image src="/img/bg_curves.svg" alt="" fill className="object-cover object-bottom" priority />
      <Image
        src="/img/img_character.svg" alt="" width={756} height={311} priority
        className="absolute bottom-0 left-1/2 w-[560px] max-w-none -translate-x-1/2 md:w-[756px]"
      />
      <div className="relative z-10 flex w-full max-w-[772px] flex-col items-center">
        <div className="flex items-center gap-3">
          <Image src="/img/logo_ieum.svg" alt="이음편입" width={94} height={27} loading="eager" />
          <span aria-hidden>×</span>
          <span className="origin-left scale-85"><Wordmark /></span>
        </div>
        <h1 className="mt-3 mb-7 text-center text-title1 font-bold md:text-display">어느 대학 기출을 풀어볼까요?</h1>
        <HomeSearch />
        <Link href="/study" className="mt-5 flex items-center gap-2.5 text-label font-medium">
          내 공부 바로가기
          <span className="flex size-8 items-center justify-center rounded-full bg-green-500">
            <Image src="/img/ic_arrow_right.svg" alt="" width={24} height={24} loading="eager" />
          </span>
        </Link>
      </div>
    </div>
  );
}
