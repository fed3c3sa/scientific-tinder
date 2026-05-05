"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/Sidebar";
import { TinderCard } from "@/components/TinderCard";
import { allResearchers, enrichWithViewer, getUserType, listVerticals } from "@/lib/data";
import { useViewer } from "@/lib/store";
import type { ResearcherCardData } from "@/lib/types";

export default function TinderPage() {
  const router = useRouter();
  const viewer = useViewer();

  useEffect(() => {
    if (!viewer.hydrated) return;
    if (!viewer.state.user_id) router.replace("/");
    else if (getUserType(viewer.state.user_id) === "researcher") router.replace("/me");
  }, [viewer.hydrated, viewer.state.user_id, router]);

  const verticals = listVerticals();
  const counts = {
    saved: viewer.state.saved.length,
    interested: 0,
    meetings: Object.keys(viewer.state.meetings).length,
  };

  const stack = useMemo(() => {
    const enriched = enrichWithViewer(allResearchers(), {
      saved: viewer.savedSet,
      swipes: viewer.swipesMap,
      meetings: viewer.meetingsMap,
    });
    return enriched.filter((r) => !viewer.swipesMap.has(r.user_id)).sort((a, b) => b.cps - a.cps).reverse();
    // reverse so highest-CPS appears on top of the stack (rendered last in slice)
  }, [viewer.savedSet, viewer.swipesMap, viewer.meetingsMap]);

  const [counter, setCounter] = useState({ likes: 0, passes: 0, saves: 0 });

  function swipe(action: "like" | "dislike") {
    const top = stack[stack.length - 1];
    if (!top) return;
    setCounter((c) => ({ ...c, [action === "like" ? "likes" : "passes"]: c[action === "like" ? "likes" : "passes"] + 1 }));
    viewer.recordSwipe(top.user_id, action);
  }

  function save() {
    const top = stack[stack.length - 1];
    if (!top) return;
    setCounter((c) => ({ ...c, saves: c.saves + 1 }));
    viewer.toggleSave(top.user_id, true);
  }

  const top = stack[stack.length - 1];

  return (
    <div className="min-h-screen flex">
      <Sidebar counts={counts} verticals={verticals} />
      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold">Swipe mode</h1>
            <div className="text-[12px] text-muted tabular-nums">
              ✓ {counter.likes} · ★ {counter.saves} · ✕ {counter.passes}
            </div>
          </div>

          <div className="relative w-full" style={{ aspectRatio: "3/4.6" }}>
            <AnimatePresence>
              {stack.slice(-3).map((r, idx, arr) => {
                const isTop = idx === arr.length - 1;
                return (
                  <div
                    key={r.user_id}
                    className="absolute inset-0"
                    style={{
                      transform: `translateY(${(arr.length - 1 - idx) * 8}px) scale(${1 - (arr.length - 1 - idx) * 0.03})`,
                      zIndex: idx,
                      pointerEvents: isTop ? "auto" : "none",
                    }}
                  >
                    {isTop ? <TinderCard r={r} onSwipe={swipe} onSave={save} /> : <CardShell r={r} />}
                  </div>
                );
              })}
            </AnimatePresence>
            {!top && (
              <div className="absolute inset-0 flex items-center justify-center bg-card rounded-2xl border border-line">
                <div className="text-center px-6">
                  <div className="text-3xl">🎉</div>
                  <div className="font-medium mt-3">No more researchers</div>
                  <div className="text-[12px] text-muted mt-1">Check the Saved tab or Discover view to keep going.</div>
                </div>
              </div>
            )}
          </div>

          <div className="text-center text-[11px] text-muted mt-4">Drag → like · Drag ← pass · ★ save</div>
        </div>
      </main>
    </div>
  );
}

function CardShell({ r }: { r: ResearcherCardData }) {
  return (
    <div className="absolute inset-0 bg-card rounded-2xl border border-line shadow-md p-6">
      <div className="text-[12px] text-muted">{r.field}</div>
      <h2 className="text-lg font-medium mt-1 leading-snug">{r.project_title}</h2>
    </div>
  );
}
