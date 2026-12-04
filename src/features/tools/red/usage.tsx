"use client";

import { useCallback, useEffect, useRef } from "react";
import { track } from "@/features/tools/subnetting/track";
import type { redItems, redPages } from "@/lib/stats/events";

export type RedItem = (typeof redItems)[number];
export type RedPage = (typeof redPages)[number];

/**
 * Counts a tool once per page load, the first time it is really used (an
 * edit, a choice, or arriving through a direct link). Anonymous: see track().
 */
export function useFirstUse(item: RedItem, page: RedPage): () => void {
  const sent = useRef(false);
  return useCallback(() => {
    if (sent.current) return;
    sent.current = true;
    track({ tool: "red", event: "use", item, page });
  }, [item, page]);
}

/** For pages that are used just by being seen (CIDR table, a port's page). */
export function TrackView({ item }: { item: RedItem }) {
  const used = useFirstUse(item, "propia");
  useEffect(() => used(), [used]);
  return null;
}
