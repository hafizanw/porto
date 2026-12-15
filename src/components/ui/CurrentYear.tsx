"use client";

import { useSyncExternalStore } from "react";

function subscribe(refresh: () => void) {
  window.addEventListener("focus", refresh);
  return () => window.removeEventListener("focus", refresh);
}

export default function CurrentYear({ initialYear }: { initialYear: number }) {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => initialYear);
}
