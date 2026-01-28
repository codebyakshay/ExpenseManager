// src/hook/useSyncStatus.ts

import { useCallback, useState, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getPendingExpensesCount } from "../storage/expenseRepo";
import { useAppStore } from "../store/useAppStore";

export function useSyncStatus() {
  const [pendingCount, setPendingCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const dataUpdateTicket = useAppStore((state) => state.dataUpdateTicket);

  const checkStatus = useCallback(async () => {
    try {
      const count = await getPendingExpensesCount();
      setPendingCount(count);
    } catch (error) {
      console.error("Failed to fetch pending expenses count:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkStatus();
    }, [checkStatus]),
  );

  // AUTO REFRESH: Update count when background sync finishes
  useEffect(() => {
    checkStatus();
  }, [dataUpdateTicket, checkStatus]);

  return {
    pendingCount,
    isSynced: pendingCount === 0,
    refresh: checkStatus,
  };
}
