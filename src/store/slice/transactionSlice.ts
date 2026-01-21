import { StateCreator } from "zustand";

export interface TransactionSliceType {
  lastSyncTimestamp: number | null;

  //actions
  setLastSyncTimestamp: (timestamp: number | null) => void;
}

export const createTransactionSlice: StateCreator<TransactionSliceType> = (
  set,
) => ({
  lastSyncTimestamp: null,
  setLastSyncTimestamp: (timestamp) => set({ lastSyncTimestamp: timestamp }),
});
