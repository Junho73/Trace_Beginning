import Image from "next/image";

/** Grey picture that turns green while its card (`group`) is hovered or focused. */
export function CardImage({ name, height }: { name: string; height: number }) {
  return (
    <div className="relative overflow-hidden rounded-t-xl" style={{ height }}>
      <Image src={`/img/${name}_default.png`} alt="" fill loading="eager" className="object-cover" />
      <Image
        src={`/img/${name}_active.png`} alt="" fill
        className="object-cover opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
      />
    </div>
  );
}

export const CARD =
  "group rounded-xl border border-gray-200 bg-white transition-transform focus-within:border-green-500 md:hover:-translate-y-6 motion-reduce:transform-none";
