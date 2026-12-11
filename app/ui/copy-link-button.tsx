"use client";

import { useState } from "react";

export function CopyLinkButton() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Link copied to clipboard");
    } catch {
      setStatus("Could not copy the link");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
      >
        Copy link
      </button>
      <span role="status" className="text-sm text-subtle">
        {status}
      </span>
    </>
  );
}
