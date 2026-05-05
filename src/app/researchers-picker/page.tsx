"use client";

import { useRouter } from "next/navigation";
import { allResearchers } from "@/lib/data";
import { avatarUrl } from "@/lib/images";
import { useViewer } from "@/lib/store";

export default function ResearchersPicker() {
  const router = useRouter();
  const viewer = useViewer();
  const rows = [...allResearchers()].sort((a, b) => b.cps - a.cps);

  function pick(id: string) {
    viewer.setUser(id);
    router.push("/me");
  }

  return (
    <main className="min-h-screen px-8 py-16 max-w-5xl mx-auto">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 rounded-full bg-ink" />
        <span className="font-medium">Match.science</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">Pick a researcher to view their dashboard</h1>
      <p className="text-muted mt-2 max-w-xl">Switches into the &quot;My project&quot; view from the researcher&apos;s perspective.</p>

      <div className="grid grid-cols-2 gap-3 mt-10">
        {rows.map((r) => (
          <button
            key={r.user_id}
            onClick={() => pick(r.user_id)}
            className="w-full text-left bg-card border border-line rounded-2xl p-5 hover:border-ink hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-4"
          >
            <img src={avatarUrl(r.user_id, 96)} alt={r.name} className="w-12 h-12 rounded-full object-cover ring-1 ring-line" />
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{r.name}</div>
              <div className="text-[12px] text-muted mt-0.5 truncate">
                {r.institution} · {r.field}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-2xl font-semibold tabular-nums">{r.cps}</div>
              <div className="text-[10px] text-muted -mt-1">CPS</div>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}
