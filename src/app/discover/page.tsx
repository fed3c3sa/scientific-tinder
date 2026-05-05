"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ResearcherCard } from "@/components/ResearcherCard";
import { DetailPanel } from "@/components/DetailPanel";
import { Sidebar } from "@/components/Sidebar";
import { KpiStrip } from "@/components/KpiStrip";
import {
  allResearchers,
  avgCps,
  enrichWithViewer,
  getUserType,
  listResearchersStatic,
  listVerticals,
} from "@/lib/data";
import { useViewer } from "@/lib/store";

export default function DiscoverPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DiscoverInner />
    </Suspense>
  );
}

function DiscoverInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const viewer = useViewer();

  useEffect(() => {
    if (!viewer.hydrated) return;
    if (!viewer.state.user_id) {
      router.replace("/");
      return;
    }
    if (getUserType(viewer.state.user_id) === "researcher") {
      router.replace("/me");
    }
  }, [viewer.hydrated, viewer.state.user_id, router]);

  const filters = {
    vertical: sp.get("vertical") ?? undefined,
    cps_min: sp.get("cps_min") ? Number(sp.get("cps_min")) : undefined,
    patent_only: sp.get("patent_only") === "1",
    search: sp.get("search") ?? undefined,
  };

  const [search, setSearch] = useState(filters.search ?? "");
  useEffect(() => setSearch(filters.search ?? ""), [filters.search]);

  const baseResearchers = listResearchersStatic(filters);
  const researchers = useMemo(
    () => enrichWithViewer(baseResearchers, { saved: viewer.savedSet, swipes: viewer.swipesMap, meetings: viewer.meetingsMap }),
    [baseResearchers, viewer.savedSet, viewer.swipesMap, viewer.meetingsMap],
  );

  const verticals = listVerticals();
  const counts = {
    saved: viewer.state.saved.length,
    interested: 0,
    meetings: Object.keys(viewer.state.meetings).length,
    avgCps: avgCps(),
    totalResearchers: allResearchers().length,
  };

  const [selectedId, setSelectedId] = useState<string | null>(researchers[0]?.user_id ?? null);
  useEffect(() => {
    if (!selectedId && researchers[0]) setSelectedId(researchers[0].user_id);
  }, [researchers, selectedId]);

  const selected = useMemo(
    () => researchers.find((r) => r.user_id === selectedId) ?? researchers[0] ?? null,
    [researchers, selectedId],
  );

  function pushFilter(next: Partial<typeof filters>) {
    const merged = { ...filters, ...next };
    const params = new URLSearchParams();
    if (merged.vertical) params.set("vertical", merged.vertical);
    if (merged.cps_min) params.set("cps_min", String(merged.cps_min));
    if (merged.patent_only) params.set("patent_only", "1");
    if (merged.search) params.set("search", merged.search);
    router.push(`/discover${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar
        counts={counts}
        verticals={verticals}
        activeVertical={filters.vertical}
        onVerticalSelect={(f) => pushFilter({ vertical: f ?? undefined })}
        filters={{ cps_min: filters.cps_min, patent_only: filters.patent_only }}
        onFilterChange={(next) => pushFilter(next)}
      />

      <main className="flex-1 px-6 py-6 max-w-[1400px]">
        <div className="flex items-center gap-3 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && pushFilter({ search: search || undefined })}
            placeholder="Search by technology, PI, institution, patent..."
            className="flex-1 bg-card border border-line rounded-lg px-4 py-2.5 text-[13px] outline-none focus:border-ink"
          />
          <button className="bg-card border border-line rounded-lg px-4 py-2.5 text-[13px]">Thesis: deep-tech</button>
          <button className="bg-card border border-line rounded-lg px-4 py-2.5 text-[13px]">Save search</button>
        </div>

        <KpiStrip matches={researchers.length} avgCps={counts.avgCps} meetings={counts.meetings} />

        <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-6 items-start">
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <div className="text-[13px] text-ink font-medium">Projects · {researchers.length} results</div>
              <div className="text-[12px] text-muted">Sorted by CPS ↓</div>
            </div>
            <div className="space-y-3">
              {researchers.map((r) => (
                <ResearcherCard
                  key={r.user_id}
                  r={r}
                  selected={r.user_id === selected?.user_id}
                  onClick={() => setSelectedId(r.user_id)}
                />
              ))}
              {researchers.length === 0 && (
                <div className="bg-card border border-line rounded-xl p-8 text-center text-muted text-sm">
                  No results. Try loosening the filters.
                </div>
              )}
            </div>
          </div>

          <DetailPanel initial={selected} />
        </div>
      </main>
    </div>
  );
}
