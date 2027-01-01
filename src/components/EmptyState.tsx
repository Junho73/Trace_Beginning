import Image from "next/image";

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col items-center pt-16 text-center">
      <Image src="/img/img_character_walk.svg" alt="" width={160} height={160} loading="eager" />
      <p className="mt-2 text-title3 font-bold text-gray-700">{title}</p>
      <p className="mt-2 text-label text-gray-600">{text}</p>
    </div>
  );
}
