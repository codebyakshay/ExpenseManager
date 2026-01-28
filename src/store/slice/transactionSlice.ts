import { StateCreator } from "zustand";

export interface TransactionSliceType {
  lastSyncTimestamp: number | null;

  consecutiveSyncFailures: number; // Start at 0
  nextSyncAttemptTimestamp: number; // Start at 0
  dataUpdateTicket: number; // Increment this to trigger UI refresh

  //actions
  setLastSyncTimestamp: (timestamp: number | null) => void;

  setSyncSuccess: () => void; // Resets failure counter
  setSyncFailure: () => void; // Increments counter and sets future timestamp
  refreshData: () => void; // Increments dataUpdateTicket
}

export const createTransactionSlice: StateCreator<TransactionSliceType> = (
  set,
) => ({
  consecutiveSyncFailures: 0,
  nextSyncAttemptTimestamp: 0,
  dataUpdateTicket: 0,
  lastSyncTimestamp: null,
  setLastSyncTimestamp: (timestamp) => set({ lastSyncTimestamp: timestamp }),
  setSyncSuccess: () =>
    set({
      consecutiveSyncFailures: 0,
      nextSyncAttemptTimestamp: 0,
      dataUpdateTicket: Date.now(), // Trigger refresh on success too
    }),
  setSyncFailure: () =>
    set((state) => {
      const nextFailCount = state.consecutiveSyncFailures + 1;
      // Base delay: 30 seconds. doubles every time: 30s, 60s, 120s...
      // Cap at 1 hour (3600000ms)
      const delay = Math.min(30000 * Math.pow(2, nextFailCount - 1), 3600000);
      return {
        consecutiveSyncFailures: nextFailCount,
        nextSyncAttemptTimestamp: Date.now() + delay,
        dataUpdateTicket: Date.now(), // Trigger refresh even on failure (to show 'failed' status)
      };
    }),
  refreshData: () => set((state) => ({ dataUpdateTicket: Date.now() })),
});
