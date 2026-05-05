"use client";

import { useRouter } from "next/navigation";
import { MetricBar } from "./MetricBar";
import { HeroPattern } from "./HeroPattern";
import { avatarUrl } from "@/lib/images";
import { useViewer } from "@/lib/store";
import type { ResearcherCardData } from "@/lib/types";

function formatTAM(field: string): string {
  const map: Record<string, string> = {
    "Solid-state Batteries": "€18.4B",
    "Carbon Capture Materials": "€22.1B",
    "Quantum Sensing": "€4.6B",
    "Medical Imaging AI": "€11.3B",
    "Brain-Computer Interface": "€2.1B",
    "Smart Grid Control": "€16.8B",
    Photovoltaics: "€41.2B",
    "Synthetic Biology": "€8.7B",
    "Computational Biology": "€6.2B",
  };
  return map[field] ?? "€7.4B";
}

function formatCAGR(field: string): string {
  const map: Record<string, string> = {
    "Solid-state Batteries": "22.1%",
    "Quantum Sensing": "31.4%",
    "Medical Imaging AI": "26.7%",
    "Carbon Capture Materials": "18.9%",
    Photovoltaics: "12.4%",
  };
  return map[field] ?? "14.6%";
}

export function DetailPanel({ initial }: { initial: ResearcherCardData | null }) {
  const router = useRouter();
  const viewer = useViewer();

  if (!initial) {
    return (
      <aside className="bg-card rounded-xl border border-line p-6 text-muted text-sm h-fit sticky top-6">
        Select a project to see the breakdown.
      </aside>
    );
  }

  const r = initial;
  const saved = viewer.savedSet.has(r.user_id);
  const swipeAction = viewer.swipesMap.get(r.user_id) ?? null;
  const meetingStatus = viewer.meetingsMap.get(r.user_id) ?? null;

  return (
    <aside className="bg-card rounded-2xl border border-line h-fit sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto scrollbar-thin">
      <div className="relative rounded-t-2xl overflow-hidden">
        <HeroPattern field={r.field} userId={r.user_id} height={120} />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
        <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-3">
          <img
            src={avatarUrl(r.user_id, 96)}
            alt={r.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-card shadow-md"
          />
          <div className="text-right">
            <div className="text-3xl font-semibold tabular-nums leading-none text-white drop-shadow">{r.cps}</div>
            <div className="text-[10px] -mt-0.5 text-white/90 drop-shadow">CPS</div>
          </div>
        </div>
      </div>
      <div className="px-6 pt-3 pb-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[16px] font-medium leading-snug">{r.project_title}</h2>
            <div className="text-[12px] text-muted mt-1">
              {r.name} · {r.institution} · TRL {r.trl_level}
            </div>
          </div>
        </div>

        <Section title="Sub-scores">
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-3">
            <MetricBar metric="mas" value={r.mas} showSub />
            <MetricBar metric="tiss" value={r.tiss} showSub />
            <MetricBar metric="ftms" value={r.ftms} showSub />
            <MetricBar metric="lals" value={r.lals} showSub />
          </div>
        </Section>

        <Section title="Market">
          <KV k="TAM 2026" v={formatTAM(r.field)} />
          <KV k="CAGR 5y" v={formatCAGR(r.field)} />
          <KV k="VC volume '25" v="€3.2B" />
          <KV k="VC deals '25" v={String(50 + (r.cps % 200))} />
        </Section>

        <Section title="IP & Science">
          <KV k="Patents" v={`${r.patent_count} granted`} />
          <KV k="Family size" v={String(r.patent_count * 3 + 2)} />
          <KV k="Forward citations" v={String(r.publication_count * 4 + 8)} />
          <KV k="Publications" v={`${r.publication_count} (Q1)`} />
        </Section>

        <Section title="Adopter landscape">
          <KV k="Potential licensees" v={`~${100 + ((r.lals * 7) % 400)}`} />
          <KV k="Open innovation index" v={r.lals >= 70 ? "High" : r.lals >= 50 ? "Medium" : "Low"} />
          <KV k="M&A in vertical" v={String(20 + (r.mas % 40))} />
          <KV k="Concentration" v="Fragmented" />
        </Section>

        <div className="grid grid-cols-2 gap-2 mt-6">
          <button
            onClick={() => viewer.requestMeeting(r.user_id)}
            disabled={!!meetingStatus}
            className="bg-ink text-cream rounded-lg px-4 py-2.5 text-sm font-medium disabled:opacity-50"
          >
            {meetingStatus ? "Meeting requested" : "Request meeting"}
          </button>
          <button
            onClick={() => viewer.toggleSave(r.user_id)}
            className={`rounded-lg px-4 py-2.5 text-sm font-medium border ${
              saved ? "bg-cream border-ink text-ink" : "bg-card border-line text-ink hover:border-muted/40"
            }`}
          >
            {saved ? "✓ Saved" : "Save"}
          </button>
          <button
            onClick={() => router.push(`/researcher/${r.user_id}`)}
            className="rounded-lg px-4 py-2.5 text-sm font-medium border border-line text-ink hover:border-muted/40 bg-card"
          >
            Similar projects
          </button>
          <button
            onClick={() => viewer.recordSwipe(r.user_id, "dislike")}
            className="rounded-lg px-4 py-2.5 text-sm font-medium border border-line text-muted hover:text-ink hover:border-muted/40 bg-card"
          >
            {swipeAction === "dislike" ? "Passed" : "Pass"}
          </button>
        </div>

        <button
          onClick={() => router.push(`/researcher/${r.user_id}`)}
          className="block w-full text-center text-[12px] text-muted hover:text-ink mt-4 underline"
        >
          Open full project page →
        </button>
      </div>
    </aside>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <div className="text-[10px] font-semibold tracking-wider text-muted uppercase">{title}</div>
      <div className="mt-2 text-[13px]">{children}</div>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-line/60 last:border-b-0">
      <span className="text-muted">{k}</span>
      <span className="text-ink tabular-nums">{v}</span>
    </div>
  );
}
