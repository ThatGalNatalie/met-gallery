"use client";

import { ModalNotice } from "@/app/ui/modal";

export default function ArtworkModalError({ retry }: { retry: () => void }) {
  return (
    <ModalNotice title="Couldn't load this artwork">
      <p role="alert">
        The Met&rsquo;s collection service didn&rsquo;t respond as expected.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
      >
        Try again
      </button>
    </ModalNotice>
  );
}
