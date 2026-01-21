// src/hooks/useBackgroundTransactionSync.ts
import { useCallback, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getPendingExpenses } from "../storage/expenseRepo";
import { useSyncTransactions } from "./useSyncTransactions";
import NetInfo from "@react-native-community/netinfo";

// Global cooldown tracker (persists across unmounts)
let lastGlobalSyncAttempt = 0;

export function useBackgroundTransactionSync() {
  const { sync, isSyncing } = useSyncTransactions();

  const run = useCallback(async () => {
    try {
      if (isSyncing) return;

      const state = await NetInfo.fetch();
      if (!state.isConnected || !state.isInternetReachable) return;

      const pending = await getPendingExpenses();
      if (pending.length === 0) return;

      lastGlobalSyncAttempt = Date.now();
      await sync(pending);
    } catch (err) {
      console.warn("Manual/Background sync failed", err);
    }
  }, [isSyncing, sync]);

  useFocusEffect(
    useCallback(() => {
      // GLOBAL COOL DOWN: 10 seconds for automatic sync
      const now = Date.now();
      if (now - lastGlobalSyncAttempt < 10000) return;

      run();
    }, [run]),
  );

  return {
    isSyncing,
    forceSync: run,
  };
}
