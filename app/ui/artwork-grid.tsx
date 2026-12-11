import Link from "next/link";
import { Suspense } from "react";
import { getArtwork } from "@/app/lib/met";
import { ArtworkImage } from "./artwork-image";
import { SectionErrorBoundary } from "./section-error-boundary";

export function ArtworkGrid({
  ids,
  preloadFirst = false,
}: {
  ids: number[];
  preloadFirst?: boolean;
}) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {ids.map((id, index) => (
        <li key={id}>
          <SectionErrorBoundary message="This artwork couldn&rsquo;t be loaded.">
            <Suspense fallback={<ArtworkCardSkeleton />}>
              <ArtworkCard id={id} preload={preloadFirst && index < 4} />
            </Suspense>
          </SectionErrorBoundary>
        </li>
      ))}
    </ul>
  );
}

async function ArtworkCard({ id, preload }: { id: number; preload: boolean }) {
  const artwork = await getArtwork(id);
  if (!artwork) return null;

  return (
    <Link
      href={`/artwork/${artwork.id}`}
      className="group block h-full rounded-lg bg-surface rainbow-border transition hover:[--border-width:3px]"
    >
      <div className="relative aspect-4/5 overflow-hidden rounded-t-lg bg-muted">
        <ArtworkImage
          src={artwork.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          preload={preload}
          className="object-contain p-3 transition-transform motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="p-3">
        <span className="line-clamp-2 text-sm font-medium">{artwork.title}</span>
        {artwork.artist && (
          <span className="mt-1 line-clamp-1 block text-sm text-subtle">
            {artwork.artist}
          </span>
        )}
      </div>
    </Link>
  );
}

function ArtworkCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="aspect-4/6 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"
    />
  );
}

export function ArtworkGridSkeleton() {
  return (
    <ul
      aria-hidden="true"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <li key={i}>
          <ArtworkCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
