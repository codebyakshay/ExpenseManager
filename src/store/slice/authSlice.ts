import { StateCreator } from "zustand";

export interface AuthSliceType {
  rootKey: string | null;
  unlockWithKey: (key: string) => void;
  lock: () => void;
}

export const createAuthSlice: StateCreator<AuthSliceType> = (set) => ({
  rootKey: null,
  unlockWithKey: (key: string) => set({ rootKey: key }),
  lock: () => set({ rootKey: null }),
});
