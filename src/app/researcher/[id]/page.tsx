import { notFound } from "next/navigation";
import { allResearcherIds, getResearcherRowById, getTagsForUser, listResearchersStatic } from "@/lib/data";
import { ResearcherDetailClient } from "./Client";

export const dynamicParams = false;

export async function generateStaticParams() {
  return allResearcherIds().map((id) => ({ id }));
}

export default async function ResearcherDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = getResearcherRowById(id);
  if (!row) notFound();
  const tags = getTagsForUser(id);
  const similar = listResearchersStatic({ vertical: row.field })
    .filter((s) => s.user_id !== id)
    .slice(0, 3)
    .map((s) => ({
      user_id: s.user_id,
      project_title: s.project_title,
      institution: s.institution,
      cps: s.cps,
      field: s.field,
    }));
  return <ResearcherDetailClient row={row} tags={tags} similar={similar} />;
}
