import Link from "next/link";
import { Suspense } from "react";
import { getDepartments } from "@/app/lib/met";
import {
  FeaturedArtwork,
  FeaturedArtworkSkeleton,
} from "@/app/ui/featured-artwork";
import { SectionErrorBoundary } from "@/app/ui/section-error-boundary";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section aria-labelledby="featured-heading">
        <h1 id="featured-heading" className="mb-4 text-3xl font-semibold">
          Artwork of the day
        </h1>
        <SectionErrorBoundary message="Today's featured artwork couldn't be loaded.">
          <Suspense fallback={<FeaturedArtworkSkeleton />}>
            <FeaturedArtwork />
          </Suspense>
        </SectionErrorBoundary>
      </section>

      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="mb-4 text-2xl font-semibold">
          Browse by category
        </h2>
        <SectionErrorBoundary message="The categories couldn't be loaded.">
          <Suspense>
            <Categories />
          </Suspense>
        </SectionErrorBoundary>
      </section>
    </div>
  );
}

async function Categories() {
  const departments = await getDepartments();

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map(({ departmentId, displayName }) => (
        <li key={departmentId}>
          <Link
            href={`/departments/${departmentId}`}
            className="block rounded-lg bg-surface px-4 py-5 font-medium rainbow-border transition hover:[--border-width:3px]"
          >
            {displayName}
          </Link>
        </li>
      ))}
    </ul>
  );
}
