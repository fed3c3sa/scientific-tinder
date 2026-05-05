"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useViewer } from "@/lib/store";

export interface SidebarProps {
  counts: { saved: number; interested: number; meetings: number };
  verticals: { field: string; count: number }[];
  activeVertical?: string;
  onVerticalSelect?: (field: string | null) => void;
  filters?: { cps_min?: number; patent_only?: boolean };
  onFilterChange?: (next: { cps_min?: number; patent_only?: boolean }) => void;
  showResearcherView?: boolean;
}

export function Sidebar({
  counts,
  verticals,
  activeVertical,
  onVerticalSelect,
  filters,
  onFilterChange,
  showResearcherView,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const viewer = useViewer();

  function logout() {
    viewer.setUser(null);
    router.push("/");
  }

  return (
    <aside className="w-60 shrink-0 px-6 py-6 text-[13px]">
      <div className="flex items-center gap-2 mb-8">
        <span className="w-2 h-2 rounded-full bg-ink" />
        <span className="font-medium">Match.science</span>
      </div>

      <NavItem href="/discover" label="Discover" active={pathname === "/discover"} />
      <NavItem href="/saved?tab=saved" label={`Saved (${counts.saved})`} active={pathname === "/saved"} />
      <NavItem href="/saved?tab=interested" label={`Interested (${counts.interested})`} />
      <NavItem href="/saved?tab=meetings" label={`Meetings (${counts.meetings})`} />
      <NavItem href="/tinder" label="Swipe mode" active={pathname === "/tinder"} />
      {showResearcherView && <NavItem href="/me" label="My project" active={pathname === "/me"} />}

      {verticals.length > 0 && (
        <>
          <div className="mt-8 mb-3 text-[10px] font-semibold tracking-wider text-muted uppercase">Verticals</div>
          <div className="space-y-1">
            <button
              onClick={() => onVerticalSelect?.(null)}
              className={`w-full flex justify-between px-2 py-1 rounded ${
                !activeVertical ? "bg-ink/5 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span>All</span>
              <span className="tabular-nums">{verticals.reduce((a, v) => a + v.count, 0)}</span>
            </button>
            {verticals.slice(0, 8).map((v) => (
              <button
                key={v.field}
                onClick={() => onVerticalSelect?.(v.field)}
                className={`w-full flex justify-between px-2 py-1 rounded ${
                  activeVertical === v.field ? "bg-ink/5 text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span className="truncate text-left">{v.field}</span>
                <span className="tabular-nums">{v.count}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {onFilterChange && (
        <>
          <div className="mt-8 mb-3 text-[10px] font-semibold tracking-wider text-muted uppercase">Quick filters</div>
          <div className="space-y-1">
            <FilterRow
              label="CPS > 70"
              active={filters?.cps_min === 70}
              onClick={() => onFilterChange({ ...filters, cps_min: filters?.cps_min === 70 ? undefined : 70 })}
            />
            <FilterRow
              label="Patent granted"
              active={!!filters?.patent_only}
              onClick={() => onFilterChange({ ...filters, patent_only: !filters?.patent_only })}
            />
          </div>
        </>
      )}

      <button onClick={logout} className="mt-12 text-[12px] text-muted hover:text-ink">
        ← Switch profile
      </button>
    </aside>
  );
}

function NavItem({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={`block px-2 py-1.5 rounded ${active ? "bg-ink/5 text-ink font-medium" : "text-muted hover:text-ink"}`}
    >
      {label}
    </Link>
  );
}

function FilterRow({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex justify-between items-center px-2 py-1 rounded ${
        active ? "bg-ink/5 text-ink" : "text-muted hover:text-ink"
      }`}
    >
      <span>{label}</span>
      {active && <span className="text-[10px]">✓</span>}
    </button>
  );
}
