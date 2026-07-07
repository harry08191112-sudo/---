"use client";

import { create } from "zustand";
import { addBookToGenre } from "@/lib/pot-logic";
import {
  createInitialState,
  loadGardenState,
  saveGardenState,
} from "@/lib/storage";
import type { GardenState, RecordBookInput } from "@/types/garden";

interface AnimationState {
  potId: string | null;
  type: "grow" | "new" | null;
}

interface GardenStore extends GardenState {
  hydrated: boolean;
  animation: AnimationState;
  selectedPotId: string | null;
  isRecordModalOpen: boolean;
  hydrate: () => void;
  openRecordModal: () => void;
  closeRecordModal: () => void;
  selectPot: (potId: string | null) => void;
  recordBook: (input: RecordBookInput) => void;
  clearAnimation: () => void;
}

function persist(state: GardenState) {
  saveGardenState({ user: state.user, pots: state.pots });
}

export const useGardenStore = create<GardenStore>((set, get) => ({
  ...createInitialState(),
  hydrated: false,
  animation: { potId: null, type: null },
  selectedPotId: null,
  isRecordModalOpen: false,

  hydrate: () => {
    const saved = loadGardenState();
    if (saved) {
      set({ ...saved, hydrated: true });
    } else {
      const initial = createInitialState();
      persist(initial);
      set({ ...initial, hydrated: true });
    }
  },

  openRecordModal: () => set({ isRecordModalOpen: true }),
  closeRecordModal: () => set({ isRecordModalOpen: false }),
  selectPot: (potId) => set({ selectedPotId: potId }),

  recordBook: (input) => {
    const { user, pots } = get();
    const result = addBookToGenre(pots, user.id, input, () => crypto.randomUUID());

    const nextState = { user, pots: result.pots };
    persist(nextState);

    set({
      ...nextState,
      isRecordModalOpen: false,
      animation: {
        potId: result.updatedPotId,
        type: result.isNewPot ? "new" : "grow",
      },
    });
  },

  clearAnimation: () =>
    set({ animation: { potId: null, type: null } }),
}));
