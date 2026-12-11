"use client";

import { useEffect, useRef } from "react";

const REFRESH_INTERVAL_MS = 30_000;
const MAX_RETRY_MS = 120_000;

export function useAutoRefresh(
  refresh: () => Promise<void>,
  enabled = true,
  immediate = false,
) {
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;

  useEffect(() => {
    if (!enabled) return;
    let stopped = false;
    let running = false;
    let wakeAfterRun = false;
    let failures = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = (delay: number) => {
      clearTimeout(timer);
      if (!stopped && document.visibilityState === "visible" && navigator.onLine) {
        timer = setTimeout(run, delay);
      }
    };

    const run = async () => {
      if (stopped || document.visibilityState !== "visible" || !navigator.onLine) return;
      if (running) {
        wakeAfterRun = true;
        return;
      }
      running = true;
      try {
        await refreshRef.current();
        failures = 0;
      } catch (error) {
        failures += 1;
        console.error("Automatic refresh failed", error);
      } finally {
        running = false;
        if (wakeAfterRun) {
          wakeAfterRun = false;
          schedule(0);
        } else {
          schedule(Math.min(REFRESH_INTERVAL_MS * 2 ** failures, MAX_RETRY_MS));
        }
      }
    };

    const wake = () => {
      if (document.visibilityState === "visible" && navigator.onLine) schedule(0);
      else clearTimeout(timer);
    };
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("online", wake);
    window.addEventListener("offline", wake);
    schedule(immediate ? 0 : REFRESH_INTERVAL_MS);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("online", wake);
      window.removeEventListener("offline", wake);
    };
  }, [enabled, immediate]);
}
