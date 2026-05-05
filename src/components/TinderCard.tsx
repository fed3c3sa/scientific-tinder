"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { MetricBar } from "./MetricBar";
import { HeroPattern } from "./HeroPattern";
import { pillsFromResearcher } from "@/lib/scoring";
import { avatarUrl } from "@/lib/images";
import type { ResearcherCardData } from "@/lib/types";

export function TinderCard({
  r,
  onSwipe,
  onSave,
}: {
  r: ResearcherCardData;
  onSwipe: (action: "like" | "dislike") => void;
  onSave: () => void;
}) {
  const x = useMotionValue(0);
  const rot = useTransform(x, [-200, 200], [-15, 15]);
  const likeOp = useTransform(x, [40, 140], [0, 1]);
  const passOp = useTransform(x, [-140, -40], [1, 0]);

  return (
    <motion.div
      className="absolute inset-0 bg-card rounded-2xl border border-line shadow-xl flex flex-col overflow-hidden"
      style={{ x, rotate: rot }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, info) => {
        if (info.offset.x > 120) onSwipe("like");
        else if (info.offset.x < -120) onSwipe("dislike");
      }}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="relative">
        <HeroPattern field={r.field} userId={r.user_id} height={180} />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-card to-transparent" />
        <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-card/95 text-ink backdrop-blur shadow-sm">
          {r.field}
        </span>
        <div className="absolute bottom-3 left-4 flex items-end gap-3">
          <img
            src={avatarUrl(r.user_id, 96)}
            alt={r.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-card shadow-md"
          />
          <div className="pb-1">
            <div className="text-[11px] text-white drop-shadow font-medium">{r.name}</div>
            <div className="text-[11px] text-white/90 drop-shadow">{r.institution}</div>
          </div>
        </div>
      </div>

      <motion.div
        style={{ opacity: likeOp }}
        className="absolute top-6 right-6 px-3 py-1 border-2 border-emerald-500 text-emerald-600 rounded font-bold rotate-12 text-sm bg-card/90 backdrop-blur z-10"
      >
        LIKE
      </motion.div>
      <motion.div
        style={{ opacity: passOp }}
        className="absolute top-6 left-6 px-3 py-1 border-2 border-red-500 text-red-600 rounded font-bold -rotate-12 text-sm bg-card/90 backdrop-blur z-10"
      >
        PASS
      </motion.div>

      <div className="px-6 pt-4 flex items-start justify-between gap-3">
        <h2 className="text-lg font-medium leading-snug">{r.project_title}</h2>
        <div className="text-right shrink-0">
          <div className="text-3xl font-semibold tabular-nums">{r.cps}</div>
          <div className="text-[10px] text-muted -mt-1">CPS</div>
        </div>
      </div>

      <p className="text-[13px] text-ink/80 mt-3 px-6 leading-relaxed">{r.abstract}</p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-6 px-6">
        <MetricBar metric="mas" value={r.mas} size="lg" showSub />
        <MetricBar metric="tiss" value={r.tiss} size="lg" showSub />
        <MetricBar metric="ftms" value={r.ftms} size="lg" showSub />
        <MetricBar metric="lals" value={r.lals} size="lg" showSub />
      </div>

      <div className="flex flex-wrap gap-2 mt-5 px-6">
        {pillsFromResearcher(r).map((p) => (
          <span key={p} className="text-[11px] px-2 py-0.5 rounded-full bg-line text-muted">
            {p}
          </span>
        ))}
        {r.tags.slice(0, 4).map((t) => (
          <span key={t.id} className="text-[11px] px-2 py-0.5 rounded-full bg-cream text-ink/70">
            #{t.name}
          </span>
        ))}
      </div>

      <div className="flex-1" />

      <div className="grid grid-cols-3 gap-3 mt-6 px-6 pb-6">
        <button
          onClick={() => onSwipe("dislike")}
          className="rounded-full aspect-square w-14 h-14 border border-line text-red-500 hover:bg-red-50 mx-auto flex items-center justify-center text-2xl"
        >
          ✕
        </button>
        <button
          onClick={onSave}
          className="rounded-full aspect-square w-14 h-14 border border-line text-amber-500 hover:bg-amber-50 mx-auto flex items-center justify-center text-2xl"
        >
          ★
        </button>
        <button
          onClick={() => onSwipe("like")}
          className="rounded-full aspect-square w-14 h-14 border border-line text-emerald-500 hover:bg-emerald-50 mx-auto flex items-center justify-center text-2xl"
        >
          ✓
        </button>
      </div>
    </motion.div>
  );
}
