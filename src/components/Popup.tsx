"use client";

import { useEffect, useId, useRef } from "react";

/** Modal built on <dialog>, so focus trapping and the inert background come from the browser. */
export function Popup({ title, text, onClose, children }: {
  title: string;
  text: string;
  /** Omit when the user has to pick one of the buttons. */
  onClose?: () => void;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => { e.preventDefault(); onClose?.(); }}
      className="m-auto w-[480px] max-w-[calc(100vw-40px)] rounded-xl bg-white p-8 text-black shadow-floating backdrop:bg-[#14141480]"
    >
      <h2 id={id} className="text-title2 font-bold text-gray-700">{title}</h2>
      <p className="mt-2 text-body whitespace-pre-line text-gray-600">{text}</p>
      {children && <div className="mt-6 flex gap-3">{children}</div>}
    </dialog>
  );
}
