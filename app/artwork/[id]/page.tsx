import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findArtwork, getHighlightIds } from "@/app/lib/met";
import { ArtworkDetails, artworkAlt } from "@/app/ui/artwork-details";

export async function generateStaticParams() {
  try {
    const ids = await getHighlightIds(12);
    return ids.map((id) => ({ id: String(id) }));
  } catch {
    return [{ id: "436532" }];
  }
}

export async function generateMetadata({
  params,
}: PageProps<"/artwork/[id]">): Promise<Metadata> {
  try {
    const artwork = await findArtwork((await params).id);
    if (!artwork) return { title: "Artwork not found" };

    const description = [artwork.artist, artwork.date, artwork.medium]
      .filter(Boolean)
      .join(" · ");

    return {
      title: artwork.title,
      description,
      openGraph: {
        title: artwork.title,
        description,
        images: [{ url: artwork.image, alt: artworkAlt(artwork) }],
      },
    };
  } catch {
    return {};
  }
}

export default function ArtworkPage(props: PageProps<"/artwork/[id]">) {
  return (
    <>
      <Link href="/" className="mb-6 inline-block text-sm underline">
        Browse the collection
      </Link>
      <Suspense fallback={<p role="status">Loading artwork…</p>}>
        <Artwork {...props} />
      </Suspense>
    </>
  );
}

async function Artwork({ params }: PageProps<"/artwork/[id]">) {
  const artwork = await findArtwork((await params).id);
  if (!artwork) notFound();

  return <ArtworkDetails artwork={artwork} />;
}
