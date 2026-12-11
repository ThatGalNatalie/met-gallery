import Link from "next/link";
import type { Artwork } from "@/app/lib/met";
import { ArtworkImage } from "./artwork-image";

export function ArtworkGrid({
  artworks,
  preloadFirst = false,
}: {
  artworks: Artwork[];
  preloadFirst?: boolean;
}) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {artworks.map((artwork, index) => (
        <li key={artwork.id}>
          <Link
            href={`/artwork/${artwork.id}`}
            prefetch={true}
            className="group block h-full rounded-lg bg-surface rainbow-border transition hover:[--border-width:3px]"
          >
            <div className="relative aspect-4/5 overflow-hidden rounded-t-lg bg-muted">
              <ArtworkImage
                src={artwork.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                preload={preloadFirst && index < 4}
                className="object-contain p-3 transition-transform motion-safe:group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <span className="line-clamp-2 text-sm font-medium">
                {artwork.title}
              </span>
              {artwork.artist && (
                <span className="mt-1 line-clamp-1 block text-sm text-subtle">
                  {artwork.artist}
                </span>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ArtworkGridSkeleton() {
  return (
    <ul
      aria-hidden="true"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <li
          key={i}
          className="aspect-4/6 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"
        />
      ))}
    </ul>
  );
}
