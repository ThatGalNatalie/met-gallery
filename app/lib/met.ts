import { cacheLife } from "next/cache";

const API = "https://collectionapi.metmuseum.org/public/collection";

export const PAGE_SIZE = 24;

const RETRYABLE_STATUSES = new Set([403, 429, 500, 502, 503, 504]);

async function metFetch(url: string, attempts = 3) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (!RETRYABLE_STATUSES.has(res.status) || attempt === attempts) return res;
    await new Promise((resolve) => setTimeout(resolve, 300 * attempt));
  }
}

export type Department = {
  departmentId: number;
  displayName: string;
};

export type Artwork = {
  id: number;
  title: string;
  artist: string;
  artistBio: string;
  date: string;
  medium: string;
  dimensions: string;
  department: string;
  creditLine: string;
  metUrl: string;
  image: string;
};

type SearchResult = { total: number; objectIDs: number[] | null };

function searchUrl(params: Record<string, number>) {
  const query = new URLSearchParams({
    q: "*",
    hasImages: "true",
    isHighlight: "true",
    ...Object.fromEntries(
      Object.entries(params).map(([key, value]) => [key, String(value)]),
    ),
  });
  return `${API}/v1.1/search?${query}`;
}

export async function getDepartments(): Promise<Department[]> {
  "use cache";
  cacheLife("max");

  const res = await metFetch(`${API}/v1/departments`);
  if (!res.ok) throw new Error(`Met API departments failed: ${res.status}`);
  const { departments } = await res.json();
  return departments;
}

export async function getArtwork(id: number): Promise<Artwork | null> {
  "use cache";
  cacheLife("days");

  const res = await metFetch(`${API}/v1/objects/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Met API object ${id} failed: ${res.status}`);
  const data = await res.json();
  if (!data.primaryImageSmall) return null;

  return {
    id: data.objectID,
    title: data.title,
    artist: data.artistDisplayName,
    artistBio: data.artistDisplayBio,
    date: data.objectDate,
    medium: data.medium,
    dimensions: data.dimensions,
    department: data.department,
    creditLine: data.creditLine,
    metUrl: data.objectURL,
    image: data.primaryImageSmall,
  };
}

export async function findArtwork(id: string) {
  return /^\d+$/.test(id) ? getArtwork(Number(id)) : null;
}

async function getDepartmentPage(departmentId: number, page: number) {
  "use cache";
  cacheLife("days");

  const res = await metFetch(
    searchUrl({
      departmentId,
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
    }),
  );
  if (!res.ok) throw new Error(`Met API search failed: ${res.status}`);
  const { total, objectIDs }: SearchResult = await res.json();
  return { totalPages: Math.ceil(total / PAGE_SIZE), ids: objectIDs ?? [] };
}

export async function getDepartmentArtworks(
  departmentId: number,
  page: number,
) {
  const { totalPages, ids } = await getDepartmentPage(departmentId, page);
  const results = await Promise.allSettled(ids.map(getArtwork));

  return {
    totalPages,
    artworks: results.flatMap((r) =>
      r.status === "fulfilled" && r.value ? [r.value] : [],
    ),
    failedCount: results.filter((r) => r.status === "rejected").length,
  };
}

export async function getHighlightIds(limit: number): Promise<number[]> {
  "use cache";
  cacheLife("days");

  const res = await metFetch(searchUrl({ limit }));
  if (!res.ok) throw new Error(`Met API search failed: ${res.status}`);
  const { objectIDs }: SearchResult = await res.json();
  return objectIDs ?? [];
}

export async function getFeaturedArtwork(): Promise<Artwork | null> {
  "use cache";
  cacheLife("hours");

  const ids = await getHighlightIds(500);
  const day = Math.floor(Date.now() / 86_400_000);

  for (let i = 0; i < Math.min(ids.length, 5); i++) {
    const artwork = await getArtwork(ids[(day + i) % ids.length]);
    if (artwork) return artwork;
  }
  return null;
}
