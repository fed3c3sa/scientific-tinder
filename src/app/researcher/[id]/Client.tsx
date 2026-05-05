"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { AdvisoryBox } from "@/components/AdvisoryBox";
import { MetricBar } from "@/components/MetricBar";
import { HeroPattern } from "@/components/HeroPattern";
import { ActionHub } from "./ActionHub";
import { pillsFromResearcher } from "@/lib/scoring";
import { avatarUrl } from "@/lib/images";
import { listVerticals, getUserType } from "@/lib/data";
import { useViewer } from "@/lib/store";
import type { Profile, ResearcherRow, Tag } from "@/lib/types";

export interface SimilarItem {
  user_id: string;
  project_title: string;
  institution: string;
  cps: number;
  field: string;
}

export function ResearcherDetailClient({
  row,
  tags,
  similar,
}: {
  row: ResearcherRow & Profile;
  tags: Tag[];
  similar: SimilarItem[];
}) {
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

  return (
    <div className="min-h-screen flex">
      <Sidebar counts={counts} verticals={verticals} />
      <main className="flex-1 max-w-[1300px]">
        <div className="relative">
          <HeroPattern field={row.field} userId={row.user_id} height={300} />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cream to-transparent" />
          <div className="absolute top-5 left-8">
            <Link
              href="/discover"
              className="text-[12px] bg-card/95 backdrop-blur rounded-full px-3 py-1.5 hover:bg-card text-ink shadow-sm border border-line"
            >
              ← Back to Discover
            </Link>
          </div>
          <div className="absolute bottom-6 left-8 right-8 flex items-end justify-between gap-6">
            <div className="flex items-end gap-5">
              <img
                src={avatarUrl(row.user_id, 192)}
                alt={row.name}
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-cream shadow-xl"
              />
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-white/90 drop-shadow">
                  {row.field} · TRL {row.trl_level}
                </div>
                <h1 className="text-3xl font-semibold leading-tight mt-2 max-w-3xl text-white drop-shadow-md">
                  {row.project_title}
                </h1>
                <div className="text-[13px] text-white/95 mt-2 drop-shadow">
                  <span className="font-medium">{row.name}</span> · {row.institution} · {row.country}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0 bg-card/95 backdrop-blur rounded-2xl px-5 py-3 shadow-lg border border-line">
              <div className="text-5xl font-semibold tabular-nums leading-none">{row.cps}</div>
              <div className="text-[11px] text-muted mt-1">CPS / 100</div>
              <div className="text-[10px] text-emerald-600 mt-0.5">+4 last 30 days</div>
            </div>
          </div>
        </div>

        <div className="px-8 py-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {pillsFromResearcher(row).map((p) => (
              <span key={p} className="text-[12px] px-2.5 py-1 rounded-full bg-card border border-line">
                {p}
              </span>
            ))}
            {tags.slice(0, 8).map((t) => (
              <span
                key={t.id}
                className={`text-[12px] px-2.5 py-1 rounded-full ${
                  t.category === "technology"
                    ? "bg-chipblue text-blue-800"
                    : t.category === "industry"
                    ? "bg-chipgreen text-emerald-800"
                    : "bg-chiprose text-orange-800"
                }`}
              >
                #{t.name}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
            <div className="space-y-6">
              <Section title="Abstract">
                <p className="text-[14px] text-ink/85 leading-relaxed">{row.abstract}</p>
                <a
                  href={row.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[12px] text-ink underline mt-3"
                >
                  Open institutional page →
                </a>
              </Section>

              <Section title="Composite Performance Score">
                <div className="grid grid-cols-2 gap-x-8 gap-y-5 mt-2">
                  <MetricBar metric="mas" value={row.mas} size="lg" showSub />
                  <MetricBar metric="tiss" value={row.tiss} size="lg" showSub />
                  <MetricBar metric="ftms" value={row.ftms} size="lg" showSub />
                  <MetricBar metric="lals" value={row.lals} size="lg" showSub />
                </div>
                <div className="text-[11px] text-muted mt-4 leading-relaxed">
                  CPS combines Market (MAS), Tech &amp; IP (TISS), Feasibility (FTMS) and Adopter Landscape (LALS) with
                  weights 30/25/20/25.
                </div>
              </Section>

              <AdvisoryBox scores={{ mas: row.mas, tiss: row.tiss, ftms: row.ftms, lals: row.lals, cps: row.cps }} />

              <div className="grid grid-cols-3 gap-4">
                <Section title="Market">
                  <KV k="TAM 2026" v={tamFor(row.field)} />
                  <KV k="CAGR 5y" v={cagrFor(row.field)} />
                  <KV k="VC volume '25" v="€3.2B" />
                  <KV k="VC deals '25" v={String(50 + (row.cps % 200))} />
                </Section>
                <Section title="IP & Science">
                  <KV k="Patents" v={`${row.patent_count} granted`} />
                  <KV k="Family size" v={String(row.patent_count * 3 + 2)} />
                  <KV k="Forward citations" v={String(row.publication_count * 4 + 8)} />
                  <KV k="Publications" v={`${row.publication_count} (Q1)`} />
                </Section>
                <Section title="Adopter landscape">
                  <KV k="Potential licensees" v={`~${100 + ((row.lals * 7) % 400)}`} />
                  <KV k="Open innovation index" v={row.lals >= 70 ? "High" : row.lals >= 50 ? "Medium" : "Low"} />
                  <KV k="M&A in vertical" v={String(20 + (row.mas % 40))} />
                  <KV k="Concentration" v="Fragmented" />
                </Section>
              </div>

              {similar.length > 0 && (
                <Section title="Similar projects">
                  <div className="grid grid-cols-3 gap-3 mt-3">
                    {similar.map((s) => (
                      <Link
                        key={s.user_id}
                        href={`/researcher/${s.user_id}`}
                        className="bg-card border border-line rounded-xl overflow-hidden hover:border-ink/30 hover:shadow-md transition-all"
                      >
                        <HeroPattern field={s.field} userId={s.user_id} height={80} />
                        <div className="p-3">
                          <div className="text-[12px] font-medium text-ink leading-snug line-clamp-2">{s.project_title}</div>
                          <div className="flex items-baseline justify-between mt-1">
                            <div className="text-[10px] text-muted truncate">{s.institution}</div>
                            <div className="text-[14px] font-semibold tabular-nums">{s.cps}</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </Section>
              )}
            </div>

            <ActionHub userId={row.user_id} website={row.website} />
          </div>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-card border border-line rounded-xl p-5">
      <h3 className="text-[10px] font-semibold tracking-wider text-muted uppercase">{title}</h3>
      <div className="mt-3 text-[13px]">{children}</div>
    </section>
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

function tamFor(field: string): string {
  const map: Record<string, string> = {
    "Solid-state Batteries": "€18.4B",
    "Carbon Capture Materials": "€22.1B",
    "Quantum Sensing": "€4.6B",
    "Medical Imaging AI": "€11.3B",
    "Brain-Computer Interface": "€2.1B",
    "Smart Grid Control": "€16.8B",
    Photovoltaics: "€41.2B",
  };
  return map[field] ?? "€7.4B";
}
function cagrFor(field: string): string {
  const map: Record<string, string> = {
    "Solid-state Batteries": "22.1%",
    "Quantum Sensing": "31.4%",
    "Medical Imaging AI": "26.7%",
    "Carbon Capture Materials": "18.9%",
    Photovoltaics: "12.4%",
  };
  return map[field] ?? "14.6%";
}
