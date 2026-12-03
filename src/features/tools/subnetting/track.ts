import type { StatsEvent } from "@/lib/stats/events";

/**
 * Sends one anonymous usage event to /api/stats. Fire and forget: it never
 * throws, never delays the trainer and sends nothing when the browser asks not
 * to be tracked (Global Privacy Control or Do Not Track).
 */
export function track(event: StatsEvent): void {
  try {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.globalPrivacyControl === true || nav.doNotTrack === "1") return;
    void fetch("/api/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
      keepalive: true,
      credentials: "omit",
    }).catch(() => {});
  } catch {
    // Counting is never worth an error for a student.
  }
}
