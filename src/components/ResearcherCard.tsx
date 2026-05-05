"use client";

import { MetricBar } from "./MetricBar";
import { pillsFromResearcher } from "@/lib/scoring";
import { avatarUrl } from "@/lib/images";
import type { ResearcherCardData } from "@/lib/types";

export function ResearcherCard({
  r,
  selected,
  onClick,
}: {
  r: ResearcherCardData;
  selected?: boolean;
  onClick?: () => void;
}) {
  const pills = pillsFromResearcher(r);
  return (
    <button
      onClick={onClick}
      className={`group w-full text-left bg-card rounded-2xl border transition-all overflow-hidden ${
        selected
          ? "border-ink ring-2 ring-ink/10 shadow-lg shadow-ink/5"
          : "border-line hover:border-ink/30 hover:shadow-md hover:-translate-y-0.5"
      }`}
    >
      <div className={`relative h-1 ${accentForField(r.field)}`} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <img
              src={avatarUrl(r.user_id, 96)}
              alt={r.name}
              className="w-11 h-11 rounded-full object-cover ring-1 ring-line shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-medium text-ink leading-snug">{r.project_title}</h3>
              <div className="text-[12px] text-muted mt-1">
                <span className="font-medium text-ink/80">{r.name}</span>
                <span> · {r.institution} · </span>
                <span className="inline-flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${dotForField(r.field)}`} />
                  {r.field}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="relative">
              <div className="text-2xl font-semibold tabular-nums">{r.cps}</div>
              <div className="text-[10px] text-muted -mt-1">CPS</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-4">
          <MetricBar metric="mas" value={r.mas} />
          <MetricBar metric="tiss" value={r.tiss} />
          <MetricBar metric="ftms" value={r.ftms} />
          <MetricBar metric="lals" value={r.lals} />
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {pills.map((p) => (
            <Pill key={p} text={p} />
          ))}
          {r.saved && <Pill text="✓ Saved" tone="dark" />}
          {r.meeting_status && <Pill text="Meeting requested" tone="dark" />}
        </div>
      </div>
    </button>
  );
}

function accentForField(field: string): string {
  const map: Record<string, string> = {
    "Computational Biology": "bg-emerald-500",
    "Quantum Sensing": "bg-violet-500",
    "Protein Folding AI": "bg-fuchsia-500",
    Nanomedicine: "bg-rose-500",
    "AgriSensor Networks": "bg-lime-500",
    "Carbon Capture Materials": "bg-emerald-600",
    "Medical Imaging AI": "bg-sky-500",
    "Smart Grid Control": "bg-yellow-500",
    "Desalination Tech": "bg-cyan-500",
    "Earthquake Prediction ML": "bg-stone-500",
    "Cybersecurity Protocols": "bg-indigo-500",
    "Bioplastic Synthesis": "bg-green-500",
    "Solid-state Batteries": "bg-blue-500",
    "Fusion Energy": "bg-orange-500",
    "Synthetic Biology": "bg-pink-500",
    "Robotic Surgery": "bg-cyan-600",
    "Edge Computing AI": "bg-violet-600",
    "Brain-Computer Interface": "bg-purple-500",
    Photovoltaics: "bg-amber-500",
    Bioinformatics: "bg-teal-500",
  };
  return map[field] ?? "bg-stone-400";
}

function dotForField(field: string): string {
  const map: Record<string, string> = {
    "Computational Biology": "bg-emerald-500",
    "Quantum Sensing": "bg-violet-500",
    "Protein Folding AI": "bg-fuchsia-500",
    Nanomedicine: "bg-rose-500",
    "AgriSensor Networks": "bg-lime-500",
    "Carbon Capture Materials": "bg-emerald-600",
    "Medical Imaging AI": "bg-sky-500",
    "Smart Grid Control": "bg-yellow-500",
    "Desalination Tech": "bg-cyan-500",
    "Earthquake Prediction ML": "bg-stone-500",
    "Cybersecurity Protocols": "bg-indigo-500",
    "Bioplastic Synthesis": "bg-green-500",
    "Solid-state Batteries": "bg-blue-500",
    "Fusion Energy": "bg-orange-500",
    "Synthetic Biology": "bg-pink-500",
    "Robotic Surgery": "bg-cyan-600",
    "Edge Computing AI": "bg-violet-600",
    "Brain-Computer Interface": "bg-purple-500",
    Photovoltaics: "bg-amber-500",
    Bioinformatics: "bg-teal-500",
  };
  return map[field] ?? "bg-stone-400";
}

function Pill({ text, tone = "default" }: { text: string; tone?: "default" | "dark" }) {
  const cls =
    tone === "dark"
      ? "bg-ink text-cream"
      : text.includes("Patent granted")
      ? "bg-chipgreen text-emerald-800"
      : text.includes("Patent pending")
      ? "bg-chiprose text-orange-800"
      : text.includes("Strong thesis fit")
      ? "bg-chipgreen text-emerald-800"
      : text.includes("Pre-clinical")
      ? "bg-chiprose text-orange-800"
      : text.includes("Market-ready")
      ? "bg-chipblue text-blue-800"
      : "bg-line text-muted";
  return <span className={`text-[11px] px-2 py-0.5 rounded-full ${cls}`}>{text}</span>;
}
