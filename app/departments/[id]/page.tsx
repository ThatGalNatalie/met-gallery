import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDepartmentPage, getDepartments } from "@/app/lib/met";
import { ArtworkGrid, ArtworkGridSkeleton } from "@/app/ui/artwork-grid";
import { Pagination } from "@/app/ui/pagination";

async function findDepartment(id: string) {
  const departments = await getDepartments();
  return departments.find((d) => String(d.departmentId) === id);
}

export async function generateStaticParams() {
  try {
    const departments = await getDepartments();
    return departments.map((d) => ({ id: String(d.departmentId) }));
  } catch {
    return [{ id: "11" }];
  }
}

export async function generateMetadata({
  params,
}: PageProps<"/departments/[id]">): Promise<Metadata> {
  try {
    const department = await findDepartment((await params).id);
    if (!department) return { title: "Category not found" };

    return {
      title: department.displayName,
      description: `Highlights from the ${department.displayName} collection at The Met.`,
    };
  } catch {
    return {};
  }
}

export default function DepartmentPage(props: PageProps<"/departments/[id]">) {
  return (
    <Suspense fallback={<ArtworkGridSkeleton />}>
      <Gallery {...props} />
    </Suspense>
  );
}

async function Gallery({
  params,
  searchParams,
}: PageProps<"/departments/[id]">) {
  const [{ id }, { page: pageParam }] = await Promise.all([
    params,
    searchParams,
  ]);
  const department = await findDepartment(id);
  if (!department) notFound();

  const requestedPage = Number(pageParam);
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const { ids, totalPages } = await getDepartmentPage(
    department.departmentId,
    page,
  );
  if (ids.length === 0 && page > 1) notFound();

  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold">{department.displayName}</h1>
      <ArtworkGrid ids={ids} preloadFirst />
      <Pagination page={page} totalPages={totalPages} />
    </>
  );
}
