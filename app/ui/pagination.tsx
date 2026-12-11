import Link from "next/link";

export function Pagination({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  const linkClass =
    "rounded-md px-4 py-2 text-sm rainbow-border hover:[--border-width:3px]";

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-center gap-4"
    >
      {page > 1 && (
        <Link href={`?page=${page - 1}`} rel="prev" className={linkClass}>
          Previous
        </Link>
      )}
      <span className="text-sm text-subtle">
        Page {page} of {totalPages}
      </span>
      {page < totalPages && (
        <Link href={`?page=${page + 1}`} rel="next" className={linkClass}>
          Next
        </Link>
      )}
    </nav>
  );
}
