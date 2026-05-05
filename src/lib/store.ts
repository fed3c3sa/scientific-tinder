"use client";

import { useEffect, useState, useCallback } from "react";

const KEY = "matchscience.v1";

export interface ViewerState {
  user_id: string | null;
  saved: string[];
  swipes: Record<string, "like" | "dislike">;
  meetings: Record<string, string>;
}

const EMPTY: ViewerState = { user_id: null, saved: [], swipes: {}, meetings: {} };

function read(): ViewerState {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return EMPTY;
  }
}

function write(s: ViewerState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent("matchscience:viewer-change"));
}

export interface ViewerStateView {
  state: ViewerState;
  hydrated: boolean;
  savedSet: Set<string>;
  swipesMap: Map<string, "like" | "dislike">;
  meetingsMap: Map<string, string>;
  setUser: (id: string | null) => void;
  toggleSave: (id: string, on?: boolean) => void;
  recordSwipe: (id: string, action: "like" | "dislike") => void;
  requestMeeting: (id: string) => void;
  reset: () => void;
}

export function useViewer(): ViewerStateView {
  const [state, setState] = useState<ViewerState>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(read());
    setHydrated(true);
    const onChange = () => setState(read());
    window.addEventListener("matchscience:viewer-change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("matchscience:viewer-change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const setUser = useCallback((id: string | null) => {
    const next = { ...read(), user_id: id };
    write(next);
    setState(next);
  }, []);

  const toggleSave = useCallback((id: string, on?: boolean) => {
    const cur = read();
    const isSaved = cur.saved.includes(id);
    const want = on === undefined ? !isSaved : on;
    const next = {
      ...cur,
      saved: want ? Array.from(new Set([...cur.saved, id])) : cur.saved.filter((x) => x !== id),
    };
    write(next);
    setState(next);
  }, []);

  const recordSwipe = useCallback((id: string, action: "like" | "dislike") => {
    const cur = read();
    const next = { ...cur, swipes: { ...cur.swipes, [id]: action } };
    write(next);
    setState(next);
  }, []);

  const requestMeeting = useCallback((id: string) => {
    const cur = read();
    const next = { ...cur, meetings: { ...cur.meetings, [id]: "requested" } };
    write(next);
    setState(next);
  }, []);

  const reset = useCallback(() => {
    write(EMPTY);
    setState(EMPTY);
  }, []);

  return {
    state,
    hydrated,
    savedSet: new Set(state.saved),
    swipesMap: new Map(Object.entries(state.swipes)) as Map<string, "like" | "dislike">,
    meetingsMap: new Map(Object.entries(state.meetings)),
    setUser,
    toggleSave,
    recordSwipe,
    requestMeeting,
    reset,
  };
}

export function getViewerSync(): ViewerState {
  return read();
}
