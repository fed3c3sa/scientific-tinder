"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { listInvestors } from "@/lib/data";
import { logoUrl } from "@/lib/images";
import { useViewer } from "@/lib/store";

export default function Home() {
  const router = useRouter();
  const investors = listInvestors();
  const viewer = useViewer();

  useEffect(() => {
    // No auto-redirect — user can switch from here.
  }, [viewer.hydrated]);

  function pick(id: string) {
    viewer.setUser(id);
    router.push("/discover");
  }

  return (
    <main className="min-h-screen px-8 py-16 max-w-5xl mx-auto">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-ink" />
        <span className="font-medium tracking-tight">Match.science</span>
      </div>
      <h1 className="text-4xl font-semibold tracking-tight">Where deep-tech meets capital.</h1>
      <p className="text-muted mt-3 max-w-xl text-[15px]">
        Pick a profile to log in as. Each investor has different stage focus, ticket size and risk appetite, which shapes
        the Discover feed.
      </p>

      <div className="grid grid-cols-2 gap-3 mt-10">
        {investors.map((i) => (
          <button
            key={i.user_id}
            onClick={() => pick(i.user_id)}
            className="w-full text-left bg-card border border-line rounded-2xl p-5 hover:border-ink hover:shadow-md hover:-translate-y-0.5 transition-all flex gap-4"
          >
            <img src={logoUrl(i.name)} alt="" className="w-12 h-12 rounded-xl shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-medium truncate">{i.name}</div>
                <div className="text-[11px] text-muted tabular-nums shrink-0">
                  €{Math.round(i.ticket_min / 1000)}k–€
                  {i.ticket_max >= 1_000_000 ? `${i.ticket_max / 1_000_000}M` : `${i.ticket_max / 1000}k`}
                </div>
              </div>
              <div className="text-[12px] text-muted mt-0.5">
                {i.investor_type.replace("_", " ").toUpperCase()} · {i.stage_focus.replace("_", " ")} · {i.country}
              </div>
              <div className="text-[12px] text-muted mt-2 line-clamp-2">{i.short_description}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted mt-2">Risk: {i.risk_appetite}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12 text-[12px] text-muted">
        Want to see the researcher dashboard instead?{" "}
        <Link href="/researchers-picker" className="underline">
          Pick a researcher
        </Link>
        .
      </div>
    </main>
  );
}
