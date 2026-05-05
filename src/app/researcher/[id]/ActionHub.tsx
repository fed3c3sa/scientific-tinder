"use client";

import { useViewer } from "@/lib/store";

export function ActionHub({ userId, website }: { userId: string; website: string }) {
  const viewer = useViewer();
  const saved = viewer.savedSet.has(userId);
  const swipeAction = viewer.swipesMap.get(userId) ?? null;
  const meetingStatus = viewer.meetingsMap.get(userId) ?? null;

  return (
    <aside className="sticky top-6 space-y-4">
      <div className="bg-card border border-line rounded-xl p-5">
        <h3 className="text-[10px] font-semibold tracking-wider text-muted uppercase">Action hub</h3>
        <div className="mt-3 space-y-2">
          <button
            disabled={!!meetingStatus}
            onClick={() => viewer.requestMeeting(userId)}
            className="w-full bg-ink text-cream rounded-lg px-4 py-3 text-[13px] font-medium disabled:opacity-50"
          >
            {meetingStatus ? "✓ Meeting requested" : "Request meeting"}
          </button>
          <button
            onClick={() => viewer.toggleSave(userId)}
            className={`w-full rounded-lg px-4 py-3 text-[13px] font-medium border ${
              saved ? "bg-cream border-ink text-ink" : "bg-card border-line hover:border-muted/40"
            }`}
          >
            {saved ? "✓ Saved to watchlist" : "Save to watchlist"}
          </button>
          <button
            onClick={() => viewer.recordSwipe(userId, "like")}
            className="w-full rounded-lg px-4 py-3 text-[13px] font-medium border border-line bg-card hover:border-emerald-400 hover:text-emerald-700"
          >
            {swipeAction === "like" ? "✓ Liked" : "♡ Like"}
          </button>
          <button
            onClick={() => viewer.recordSwipe(userId, "dislike")}
            className="w-full rounded-lg px-4 py-3 text-[13px] font-medium border border-line bg-card text-muted hover:border-muted/40 hover:text-ink"
          >
            {swipeAction === "dislike" ? "Passed" : "Pass"}
          </button>
        </div>
      </div>

      <div className="bg-card border border-line rounded-xl p-5">
        <h3 className="text-[10px] font-semibold tracking-wider text-muted uppercase">Documents</h3>
        <div className="mt-3 space-y-2 text-[13px]">
          <DocLink label="Pitch deck" sub="PDF · 12 slides" />
          <DocLink label="Technical one-pager" sub="PDF · 2 pp" />
          <DocLink label="Patent WO/2024" sub="USPTO · granted" />
          <a href={website} target="_blank" rel="noreferrer" className="block text-[12px] underline text-muted hover:text-ink mt-2">
            Institutional page →
          </a>
        </div>
      </div>

      <div className="bg-card border border-line rounded-xl p-5">
        <h3 className="text-[10px] font-semibold tracking-wider text-muted uppercase">Contacts</h3>
        <div className="mt-3 text-[13px] text-muted">
          <div className="flex justify-between py-1">
            <span>TTO lead</span>
            <span className="text-ink">Marco Bianchi</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Avg. response</span>
            <span className="text-ink">1.2 days</span>
          </div>
          <button className="mt-3 w-full text-[12px] border border-line rounded-lg px-3 py-2 hover:border-ink/30">
            Open chat channel
          </button>
        </div>
      </div>
    </aside>
  );
}

function DocLink({ label, sub }: { label: string; sub: string }) {
  return (
    <button className="w-full flex items-center justify-between bg-cream/50 hover:bg-cream rounded-lg px-3 py-2 text-left">
      <div>
        <div className="text-[13px] text-ink">{label}</div>
        <div className="text-[10px] text-muted">{sub}</div>
      </div>
      <span className="text-[11px] text-muted">↓</span>
    </button>
  );
}
