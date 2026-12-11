import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Not found</h1>
      <p>We couldn&rsquo;t find that page or artwork.</p>
      <Link href="/" className="underline">
        Back to the museum
      </Link>
    </div>
  );
}
