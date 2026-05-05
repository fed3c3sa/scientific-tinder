"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { MetricBar } from "@/components/MetricBar";
import { AdvisoryBox } from "@/components/AdvisoryBox";
import { HeroPattern } from "@/components/HeroPattern";
import { avatarUrl } from "@/lib/images";
import {
  getProfile,
  getResearcherRowById,
  getUserType,
  listVerticals,
  seededLikersOf,
} from "@/lib/data";
import { useViewer } from "@/lib/store";

export default function MePage() {
  const router = useRouter();
  const viewer = useViewer();

  useEffect(() => {
    if (!viewer.hydrated) return;
    if (!viewer.state.user_id) router.replace("/");
    else if (getUserType(viewer.state.user_id) !== "researcher") router.replace("/discover");
  }, [viewer.hydrated, viewer.state.user_id, router]);

  const userId = viewer.state.user_id;
  const r = userId ? getResearcherRowById(userId) : null;
  const profile = userId ? getProfile(userId) : null;
  const seeded = useMemo(() => (userId ? seededLikersOf(userId) : []), [userId]);
  const verticals = listVerticals();

  if (!r || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted text-sm">Loading…</div>
    );
  }

  const counts = {
    saved: viewer.state.saved.length,
    interested: 0,
    meetings: Object.keys(viewer.state.meetings).length,
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar counts={counts} verticals={verticals} showResearcherView />
      <main className="flex-1 max-w-[1300px]">
        <div className="bg-card border border-line rounded-2xl m-6 overflow-hidden">
          <div className="relative">
            <HeroPattern field={r.field} userId={r.user_id} height={200} />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card to-transparent" />
            <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <img
                  src={avatarUrl(r.user_id, 192)}
                  alt={profile.name}
                  className="w-20 h-20 rounded-2xl object-cover ring-4 ring-card shadow-xl"
                />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-white/95 drop-shadow">My project</div>
                  <h1 className="text-2xl font-semibold leading-snug mt-1 text-white drop-shadow-md">{r.project_title}</h1>
                  <div className="text-[13px] text-white/95 mt-1 drop-shadow">
                    {profile.name} · {r.institution} · TRL {r.trl_level}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0 bg-card/95 backdrop-blur rounded-2xl px-4 py-2 border border-line shadow-lg">
                <div className="text-4xl font-semibold tabular-nums leading-none">{r.cps}</div>
                <div className="text-[11px] text-muted mt-1">CPS</div>
                <div className="text-[10px] text-emerald-600 mt-0.5">+4 last 30 days</div>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 pt-6 grid grid-cols-4 gap-6">
            <MetricBar metric="mas" value={r.mas} size="lg" showSub />
            <MetricBar metric="tiss" value={r.tiss} size="lg" showSub />
            <MetricBar metric="ftms" value={r.ftms} size="lg" showSub />
            <MetricBar metric="lals" value={r.lals} size="lg" showSub />
          </div>
        </div>
        <div className="px-8 pb-6">
          <div className="grid grid-cols-4 gap-4 mt-2">
            <Stat label="Profile views" value="284" sub="+62 last week" />
            <Stat label="New matches" value={String(seeded.length)} sub={`${seeded.length} interested`} />
            <Stat label="Active meetings" value={String(counts.meetings)} sub={counts.meetings > 0 ? "1 NDA signed" : "—"} />
            <Stat label="Vertical ranking" value="#3" sub="of 17 in this vertical" />
          </div>

          <div className="grid grid-cols-2 gap-6 mt-6 items-start">
            <div className="bg-card border border-line rounded-xl p-5">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-[14px] font-medium">Who&apos;s interested</h3>
                <span className="text-[11px] text-muted">See all →</span>
              </div>
              <div className="space-y-2">
                {seeded.length === 0 && (
                  <div className="text-[12px] text-muted">No investors yet. Refresh the pitch deck or extend your tags.</div>
                )}
                {seeded.slice(0, 6).map((i) => (
                  <div key={i.user_id} className="flex items-center justify-between border-b border-line/60 last:border-b-0 py-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={avatarUrl(i.user_id, 96)}
                        alt={i.name}
                        className="w-9 h-9 rounded-full object-cover ring-1 ring-line"
                      />
                      <div>
                        <div className="text-[13px] font-medium">{i.name}</div>
                        <div className="text-[11px] text-muted">
                          {i.investor_type.replace("_", " ").toUpperCase()} · {i.stage_focus.replace("_", " ")}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-chipgreen text-emerald-800">
                      Liked you
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <AdvisoryBox scores={{ mas: r.mas, tiss: r.tiss, ftms: r.ftms, lals: r.lals, cps: r.cps }} />
          </div>
        </div>
      </main>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="bg-card border border-line rounded-xl p-4">
      <div className="text-[11px] text-muted">{label}</div>
      <div className="text-2xl font-semibold mt-1 tabular-nums">{value}</div>
      <div className="text-[10px] text-muted mt-1">{sub}</div>
    </div>
  );
}
