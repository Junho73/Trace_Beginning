import Image from "next/image";
import { createPortal } from "react-dom";

/** Rendered in the body: a card that lifts on hover would otherwise become the frame of this fixed screen. */
export function Preparing({ info, title }: { info: string; title: string }) {
  return createPortal(
    <div role="status" className="fixed inset-x-0 top-(--top) bottom-0 z-20 flex flex-col items-center justify-center bg-page px-5 text-center">
      <p className="text-label font-medium text-gray-600">{info}</p>
      <p className="mt-2 text-title2 font-bold text-gray-700">{title}</p>
      <div className="mt-9 h-22 w-full max-w-[672px]">
        <div className="relative h-full">
          <div className="absolute bottom-0 h-2 w-full rounded bg-gray-100" />
          <div className="walk absolute bottom-0 h-full">
            <div className="absolute bottom-0 h-2 w-full rounded bg-green-500" />
            <Image src="/img/img_character_walk.svg" alt="" width={80} height={80} className="absolute right-[-40px] bottom-1.5 max-w-none" loading="eager" />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
