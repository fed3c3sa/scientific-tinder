import { advisoryTipsFromScores } from "@/lib/scoring";
import type { Scores } from "@/lib/scoring";

const TONE: Record<string, string> = {
  MAS: "border-blue-200 bg-blue-50/60",
  TISS: "border-emerald-200 bg-emerald-50/60",
  FTMS: "border-orange-200 bg-orange-50/60",
  LALS: "border-violet-200 bg-violet-50/60",
};

export function AdvisoryBox({ scores }: { scores: Scores }) {
  const tips = advisoryTipsFromScores(scores);
  return (
    <div className="bg-card rounded-xl border border-line p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-[14px] font-medium">How to improve the CPS</h3>
        <span className="text-[11px] text-muted">What is the CPS? →</span>
      </div>
      <div className="space-y-3 mt-4">
        {tips.map((t) => (
          <div key={t.metric} className={`border rounded-lg p-3 ${TONE[t.metric]}`}>
            <div className="flex items-baseline justify-between gap-3">
              <div className="text-[13px] font-medium text-ink">
                {t.metric} · {t.title}
              </div>
              <div className="text-[11px] text-emerald-700 shrink-0 tabular-nums">+{t.delta} est.</div>
            </div>
            <div className="text-[12px] text-muted mt-1">{t.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
