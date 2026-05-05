export function KpiStrip({
  matches,
  avgCps,
  meetings,
}: {
  matches: number;
  avgCps: number;
  meetings: number;
}) {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <Kpi label="Matched projects" value={String(matches)} sub="+8 this week" />
      <Kpi label="Avg. CPS" value={String(avgCps)} sub="vs 64.1 last month" />
      <Kpi label="Cumulative TAM" value="€42.8B" sub="sum of top 10" />
      <Kpi label="Meetings requested" value={String(meetings)} sub={meetings > 0 ? `${meetings} awaiting reply` : "None yet"} />
    </div>
  );
}

function Kpi({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="bg-card rounded-xl border border-line p-4">
      <div className="text-[11px] text-muted uppercase tracking-wider">{label}</div>
      <div className="text-2xl font-semibold mt-2 tabular-nums">{value}</div>
      <div className="text-[10px] text-muted mt-1">{sub}</div>
    </div>
  );
}
