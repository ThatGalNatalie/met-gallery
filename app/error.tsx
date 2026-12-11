"use client";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="space-y-4">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p>The Met&rsquo;s collection service didn&rsquo;t respond as expected.</p>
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
