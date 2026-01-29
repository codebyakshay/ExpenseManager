import { useCallback, useEffect } from "react";
import { AppState, AppStateStatus } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getPendingExpenses } from "../storage/expenseRepo";
import { useSyncTransactions } from "./useSyncTransactions";
import { useAppStore } from "../store/useAppStore";

import NetInfo from "@react-native-community/netinfo";

let lastGlobalSyncAttempt = 0;

export function useBackgroundTransactionSync() {
  const { sync, isSyncing } = useSyncTransactions();
  const wifiOnlySync = useAppStore((state) => state.wifiOnlySync);
  const nextSyncAttemptTimestamp = useAppStore(
    (state) => state.nextSyncAttemptTimestamp,
  );
  const setSyncSuccess = useAppStore((state) => state.setSyncSuccess);
  const setSyncFailure = useAppStore((state) => state.setSyncFailure);

  const run = useCallback(
    async (force: boolean = false) => {
      try {
        if (isSyncing) return;

        const now = Date.now();

        // If not forced, respect backoff and cooldown
        if (!force) {
          // BACKOFF CHECK: If we are in a failure cooldown, don't even try.
          if (now < nextSyncAttemptTimestamp) return;

          // GLOBAL COOL DOWN: 10 seconds between any automatic syncs
          if (now - lastGlobalSyncAttempt < 10000) return;
        }

        const state = await NetInfo.fetch();
        if (!state.isConnected || !state.isInternetReachable) return;

        // WiFi Guard: skip automatic sync if on mobile data (ignore if forced)
        if (!force && wifiOnlySync && state.type !== "wifi") {
          return;
        }

        const pending = await getPendingExpenses();
        if (pending.length === 0) return;

        lastGlobalSyncAttempt = now;
        await sync(pending);

        // Reset backoff on success
        setSyncSuccess();
      } catch (err) {
        console.error("Manual/Background sync failed", err);
        // Trigger exponential backoff on any failure
        setSyncFailure();
      }
    },
    [
      isSyncing,
      sync,
      nextSyncAttemptTimestamp,
      setSyncSuccess,
      setSyncFailure,
      wifiOnlySync,
    ],
  );

  // TRIGGER 1: Screen Focus (e.g. Navigating back to Home)
  useFocusEffect(
    useCallback(() => {
      run(false);
    }, [run]),
  );

  // TRIGGER 2: App state change (e.g. Minimizing and Re-opening)
  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextAppState: AppStateStatus) => {
        if (nextAppState === "active") {
          run(false);
        }
      },
    );

    return () => {
      subscription.remove();
    };
  }, [run]);

  return {
    isSyncing,
    forceSync: () => run(true),
  };
}
