"use client";

import { catchError, type ErrorInfo } from "next/error";

function SectionError({ message }: { message: string }, { retry }: ErrorInfo) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-lg p-4 rainbow-border"
    >
      <p>{message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}

export const SectionErrorBoundary = catchError(SectionError);
