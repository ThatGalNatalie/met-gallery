"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export function Modal({
  labelledBy,
  children,
}: {
  labelledBy: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={() => router.back()}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="rainbow-border m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-xl bg-background text-foreground backdrop:bg-foreground/60"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain p-4 sm:p-6">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="rainbow-border mb-2 ml-auto block rounded-md px-3 py-1 text-sm hover:[--border-width:3px]"
        >
          Close
          <span className="sr-only"> artwork details</span>
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function ModalNotice({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Modal labelledBy="artwork-title">
      <div className="space-y-4 pb-4">
        <h1 id="artwork-title" className="text-2xl font-semibold">
          {title}
        </h1>
        {children}
      </div>
    </Modal>
  );
}
