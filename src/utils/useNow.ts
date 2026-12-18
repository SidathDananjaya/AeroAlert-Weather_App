import { useSyncExternalStore } from "react";

// One shared clock for every component, ticking every 30 seconds while in use.
let now = Date.now();
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function emit() {
  now = Date.now();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) {
    timer = setInterval(emit, 30_000);
    emit(); // refresh a value that may be stale since the last subscriber left
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getSnapshot = () => now;

/** The current time in UNIX seconds, updated live. */
export function useNow(): number {
  return Math.floor(useSyncExternalStore(subscribe, getSnapshot, getSnapshot) / 1000);
}
