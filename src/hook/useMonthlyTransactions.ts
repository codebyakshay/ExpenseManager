import { useCallback, useState, useRef, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { TransactionWithCategory } from "../types/transactionDataType";
import { getExpensesByMonthOnly } from "../storage/expenseRepo";
import { useAppStore } from "../store/useAppStore";

const PAGE_SIZE = 20;

export function useMonthlyTransactions(selectedMonth: number) {
  const [data, setData] = useState<TransactionWithCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const currentPage = useRef(0);
  const dataUpdateTicket = useAppStore((state) => state.dataUpdateTicket);

  const fetchTransactions = useCallback(
    async (page: number, append = false) => {
      if (page === 0) setLoading(true);
      else setIsFetchingMore(true);

      try {
        const result = await getExpensesByMonthOnly(
          selectedMonth,
          undefined, // Use default year (current year)
          page,
          PAGE_SIZE,
        );

        if (append) {
          setData((prev) => [...prev, ...result]);
        } else {
          setData(result);
        }

        setHasMore(result.length === PAGE_SIZE);
        currentPage.current = page;
      } catch (error) {
        console.error("Failed to fetch monthly transactions:", error);
      } finally {
        setLoading(false);
        setIsFetchingMore(false);
      }
    },
    [selectedMonth],
  );

  const refresh = useCallback(() => {
    fetchTransactions(0, false);
  }, [fetchTransactions]);

  const loadMore = useCallback(() => {
    if (!hasMore || isFetchingMore || loading) return;
    fetchTransactions(currentPage.current + 1, true);
  }, [fetchTransactions, hasMore, isFetchingMore, loading]);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  // AUTO REFRESH: When background sync updates the database
  useEffect(() => {
    if (dataUpdateTicket > 0) {
      refresh();
    }
  }, [dataUpdateTicket, refresh]);

  return {
    data,
    loading,
    isFetchingMore,
    hasMore,
    refresh,
    loadMore,
  };
}
