import type { Artwork } from "@/app/lib/met";
import { CopyLinkButton } from "./copy-link-button";
import { ArtworkImage } from "./artwork-image";

export function artworkAlt({ title, artist, medium }: Artwork) {
  return [title, artist && `by ${artist}`, medium && `(${medium})`]
    .filter(Boolean)
    .join(" ");
}

export function ArtworkDetails({
  artwork,
  titleId,
}: {
  artwork: Artwork;
  titleId?: string;
}) {
  const details = [
    ["Artist", [artwork.artist, artwork.artistBio].filter(Boolean).join(", ")],
    ["Date", artwork.date],
    ["Medium", artwork.medium],
    ["Dimensions", artwork.dimensions],
    ["Department", artwork.department],
    ["Credit", artwork.creditLine],
  ].filter(([, value]) => value);

  return (
    <article className="grid gap-6 md:grid-cols-2 md:gap-8">
      <div className="relative h-[45dvh] bg-muted md:h-[60dvh]">
        <ArtworkImage
          src={artwork.image}
          alt={artworkAlt(artwork)}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain p-2"
        />
      </div>
      <div className="flex flex-col gap-5">
        <h1 id={titleId} className="text-2xl font-semibold text-balance">
          {artwork.title}
        </h1>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 text-sm">
          {details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-subtle">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-3">
          <CopyLinkButton />
          <a
            href={artwork.metUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-4 py-2 text-sm font-medium rainbow-border hover:[--border-width:3px]"
          >
            View on metmuseum.org
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
