"use client";

import Link from "next/link";

export function SavedTabsClient({
  tab,
  counts,
}: {
  tab: "saved" | "interested" | "meetings";
  counts: { saved: number; interested: number; meetings: number };
}) {
  const items = [
    { key: "saved", label: "Saved", n: counts.saved },
    { key: "interested", label: "Interested", n: counts.interested },
    { key: "meetings", label: "Meetings", n: counts.meetings },
  ] as const;
  return (
    <div className="flex gap-1 border-b border-line">
      {items.map((it) => (
        <Link
          key={it.key}
          href={`/saved?tab=${it.key}`}
          replace
          className={`px-4 py-2 text-[13px] -mb-px border-b-2 ${
            tab === it.key ? "border-ink text-ink font-medium" : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {it.label} <span className="tabular-nums">({it.n})</span>
        </Link>
      ))}
    </div>
  );
}
