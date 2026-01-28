import { StateCreator } from "zustand";

export interface AppSliceType {
  wifiOnlySync: boolean;
  autoScan: boolean;

  setWifiOnlySync: (value: boolean) => void;
  setAutoScan: (value: boolean) => void;
}

export const createAppSlice: StateCreator<AppSliceType> = (set) => ({
  wifiOnlySync: false,
  autoScan: true,

  setWifiOnlySync: (value: boolean) => set({ wifiOnlySync: value }),
  setAutoScan: (value: boolean) => set({ autoScan: value }),
});
