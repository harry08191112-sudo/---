import { STORAGE_KEY } from "./constants";
import type { GardenState } from "@/types/garden";

export function loadGardenState(): GardenState | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as GardenState;
  } catch {
    return null;
  }
}

export function saveGardenState(state: GardenState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createInitialState(): GardenState {
  return {
    user: {
      id: crypto.randomUUID(),
      nickname: "독서가",
      createdAt: new Date().toISOString(),
    },
    pots: [],
  };
}
