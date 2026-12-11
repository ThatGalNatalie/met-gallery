"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

export function OfflineBanner() {
  const isOffline = useSyncExternalStore(
    subscribe,
    () => !navigator.onLine,
    () => false,
  );
  if (!isOffline) return null;

  return (
    <div
      role="status"
      className="bg-foreground px-4 py-2 text-center text-sm font-medium text-background"
    >
      You&rsquo;re offline. Some artwork may not load until you reconnect.
    </div>
  );
}
