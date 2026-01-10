import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { TransactionWithCategory } from "../types/transactionDataType";
import { getExpensesByMonthOnly } from "../storage/categoryRepo";

export function useMonthlyTransactions(selectedMonth: number) {
  const [data, setData] = useState<TransactionWithCategory[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getExpensesByMonthOnly(selectedMonth);
      setData(result);
    } finally {
      setLoading(false);
    }
  }, [selectedMonth]);

  useFocusEffect(
    useCallback(() => {
      fetchTransactions();
    }, [fetchTransactions]),
  );

  return { data, loading };
}
