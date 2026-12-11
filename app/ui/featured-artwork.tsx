import Link from "next/link";
import { artworkAlt } from "./artwork-details";
import { getFeaturedArtwork } from "@/app/lib/met";
import { ArtworkImage } from "./artwork-image";

export async function FeaturedArtwork() {
  const artwork = await getFeaturedArtwork();
  if (!artwork) return <p>Today&rsquo;s featured artwork is unavailable.</p>;

  return (
    <article className="grid items-center gap-6 rounded-xl bg-surface p-4 rainbow-border md:grid-cols-2 md:gap-8 md:p-6">
      <div className="relative aspect-square bg-muted">
        <ArtworkImage
          src={artwork.image}
          alt={artworkAlt(artwork)}
          fill
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
          preload
          className="object-contain p-2"
        />
      </div>
      <div className="flex flex-col items-start gap-3">
        <h2 className="text-2xl font-semibold text-balance">{artwork.title}</h2>
        <p className="text-subtle">
          {[artwork.artist, artwork.date].filter(Boolean).join(" · ")}
        </p>
        <Link
          href={`/artwork/${artwork.id}`}
          prefetch={true}
          className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
        >
          View details
          <span className="sr-only"> for {artwork.title}</span>
        </Link>
      </div>
    </article>
  );
}

export function FeaturedArtworkSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="aspect-video animate-pulse rounded-xl bg-muted motion-reduce:animate-none"
    />
  );
}
