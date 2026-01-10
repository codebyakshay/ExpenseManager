// src/hooks/useBackgroundTransactionSync.ts

import { useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { getPendingExpenses } from "../storage/expenseRepo";
import { useSyncTransactions } from "./useSyncTransactions";
import { useInternetCheck } from "./useInternetCheck";

export function useBackgroundTransactionSync() {
  const { sync, isSyncing } = useSyncTransactions();
  const { hasInternet } = useInternetCheck();

  useFocusEffect(
    useCallback(() => {
      if (isSyncing) return;

      async function run() {
        try {
          const online = await hasInternet();
          if (!online) return;

          const pending = await getPendingExpenses();
          if (pending.length === 0) return;

          await sync(pending);
        } catch (err) {
          console.warn("Background sync failed", err);
        }
      }

      run();
    }, [hasInternet, isSyncing, sync]),
  );
}
