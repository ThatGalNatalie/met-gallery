import { Suspense } from "react";
import { findArtwork } from "@/app/lib/met";
import { ArtworkDetails } from "@/app/ui/artwork-details";
import { Modal, ModalNotice } from "@/app/ui/modal";

export default function ArtworkModalPage(props: PageProps<"/artwork/[id]">) {
  return (
    <Suspense>
      <ArtworkModal {...props} />
    </Suspense>
  );
}

async function ArtworkModal({ params }: PageProps<"/artwork/[id]">) {
  const artwork = await findArtwork((await params).id);
  if (!artwork) {
    return (
      <ModalNotice title="Artwork not found">
        <p>This artwork isn&rsquo;t available.</p>
      </ModalNotice>
    );
  }

  return (
    <Modal labelledBy="artwork-title">
      <ArtworkDetails artwork={artwork} titleId="artwork-title" />
    </Modal>
  );
}
