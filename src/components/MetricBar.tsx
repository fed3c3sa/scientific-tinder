type MetricKey = "mas" | "tiss" | "ftms" | "lals";

const META: Record<MetricKey, { label: string; sub: string; color: string }> = {
  mas: { label: "MAS", sub: "Market", color: "bg-mas" },
  tiss: { label: "TISS", sub: "Tech & IP", color: "bg-tiss" },
  ftms: { label: "FTMS", sub: "Feasibility", color: "bg-ftms" },
  lals: { label: "LALS", sub: "Adopters", color: "bg-lals" },
};

export function MetricBar({
  metric,
  value,
  size = "sm",
  showSub = false,
}: {
  metric: MetricKey;
  value: number;
  size?: "sm" | "lg";
  showSub?: boolean;
}) {
  const meta = META[metric];
  const heightClass = size === "lg" ? "h-2" : "h-1.5";
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <div className="flex items-baseline justify-between text-[11px]">
        <span className="text-muted">
          <span className="text-ink font-medium">{meta.label}</span>
          {showSub && <span className="text-muted"> · {meta.sub}</span>}
        </span>
        <span className="text-ink font-medium tabular-nums">{value}</span>
      </div>
      <div className={`relative w-full ${heightClass} bg-line rounded-full overflow-hidden`}>
        <div className={`absolute left-0 top-0 ${heightClass} ${meta.color} rounded-full`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
