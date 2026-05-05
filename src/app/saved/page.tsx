"use client";

import { Suspense, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { ResearcherCard } from "@/components/ResearcherCard";
import { SavedTabsClient } from "./Tabs";
import { allResearchers, enrichWithViewer, getUserType, listVerticals } from "@/lib/data";
import { useViewer } from "@/lib/store";

export default function SavedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <SavedInner />
    </Suspense>
  );
}

function SavedInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const viewer = useViewer();

  useEffect(() => {
    if (!viewer.hydrated) return;
    if (!viewer.state.user_id) router.replace("/");
    else if (getUserType(viewer.state.user_id) === "researcher") router.replace("/me");
  }, [viewer.hydrated, viewer.state.user_id, router]);

  const tab = (sp.get("tab") ?? "saved") as "saved" | "interested" | "meetings";
  const verticals = listVerticals();

  const enriched = useMemo(
    () =>
      enrichWithViewer(allResearchers(), {
        saved: viewer.savedSet,
        swipes: viewer.swipesMap,
        meetings: viewer.meetingsMap,
      }),
    [viewer.savedSet, viewer.swipesMap, viewer.meetingsMap],
  );

  const saved = enriched.filter((r) => viewer.savedSet.has(r.user_id));
  const interested = enriched.filter((r) => viewer.swipesMap.get(r.user_id) === "like");
  const meetings = enriched.filter((r) => viewer.meetingsMap.has(r.user_id));

  const counts = { saved: saved.length, interested: interested.length, meetings: meetings.length };
  const list = tab === "saved" ? saved : tab === "interested" ? interested : meetings;
  const empty: Record<string, string> = {
    saved: "No saved projects yet. Open Discover and tap Save on something interesting.",
    interested: "Nothing liked yet. Use Discover or Swipe mode to like projects.",
    meetings: "No meetings requested. Open a project and tap Request meeting.",
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar counts={counts} verticals={verticals} />
      <main className="flex-1 px-8 py-6 max-w-[1100px]">
        <h1 className="text-2xl font-semibold mb-6">Pipeline</h1>
        <SavedTabsClient tab={tab} counts={counts} />
        <div className="space-y-3 mt-6">
          {list.length === 0 && (
            <div className="bg-card border border-line rounded-xl p-8 text-muted text-sm">{empty[tab]}</div>
          )}
          {list.map((r) => (
            <Link key={r.user_id} href={`/researcher/${r.user_id}`}>
              <ResearcherCard r={r} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
