"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { searchUniversities } from "@/lib/catalog";

type Props = {
  value: string;
  onChange: (text: string) => void;
  /** Called when a suggestion is chosen, after onChange. */
  onPick?: (universityId: string) => void;
  /** "pill" is the large search of the first screen. */
  look?: "pill" | "box";
  placement?: "up" | "down";
  tone?: "default" | "filled" | "error";
  message?: string;
};

const BORDER = { default: "border-gray-400", filled: "border-green-500", error: "border-pink-500" };

export function UniversityField({
  value, onChange, onPick, look = "box", placement = "down", tone = "default", message,
}: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const options = searchUniversities(value);
  const pill = look === "pill";

  function close() {
    setOpen(false);
    setActive(-1);
  }

  function choose(index: number) {
    onChange(options[index].name);
    close();
    onPick?.(options[index].id);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    // Enter and arrows belong to the IME while a Korean syllable is being composed.
    if (e.nativeEvent.isComposing) return;
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && options.length) {
      e.preventDefault();
      setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i < 0 && step < 0 ? options.length - 1 : (i + step + options.length) % options.length));
    } else if (e.key === "Enter" && open && active >= 0) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      close();
    }
  }

  return (
    <div className="relative w-full text-left">
      <div
        className={`flex items-center border bg-white focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 ${BORDER[tone]} ${
          pill ? "h-16 rounded-full pr-5 pl-6 shadow-floating md:h-20 md:pr-8 md:pl-8" : "h-12 flex-row-reverse gap-3 rounded-lg px-4"
        }`}
      >
        <input
          className="h-full min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-gray-600"
          placeholder="대학 이름을 입력해 주세요"
          aria-label="대학 이름"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${id}-${active}` : undefined}
          aria-invalid={tone === "error"}
          aria-describedby={message ? `${id}-message` : undefined}
          autoComplete="off"
          value={value}
          onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onBlur={close}
          onKeyDown={onKeyDown}
        />
        {pill ? (
          <button type="submit" aria-label="검색" className="p-2">
            <Image src="/img/ic_search_lg.svg" alt="" width={28} height={28} loading="eager" />
          </button>
        ) : (
          <Image src="/img/ic_search.svg" alt="" width={20} height={20} loading="eager" />
        )}
      </div>
      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label="추천 대학"
          className={`absolute z-10 w-full rounded-lg border border-gray-100 bg-white p-3 shadow-floating ${placement === "up" ? "bottom-full mb-2" : "top-full mt-2"}`}
        >
          {options.map((u, i) => (
            <li
              key={u.id}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              className={`cursor-pointer rounded-lg px-4 py-2.5 text-body hover:bg-gray-50 ${i === active ? "bg-gray-50" : ""}`}
              // Keeps the focus in the input, so blur does not close the list before the click.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {u.name}
            </li>
          ))}
          {!options.length && <li className="px-4 py-2 text-label text-gray-600">검색 결과가 없어요.</li>}
        </ul>
      )}
      {message && !open && (
        <p id={`${id}-message`} role="alert" className={`mt-1.5 text-caption text-pink-700 ${pill ? "pl-8" : ""}`}>{message}</p>
      )}
    </div>
  );
}
