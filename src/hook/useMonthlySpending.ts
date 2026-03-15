import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getTotalSpendingByMonth } from "../storage/analyticsRepo";

export function useMonthlySpending(selectedMonth: number) {
  const [currentMonthTotal, setCurrentMonthTotal] = useState(0);
  const [previousMonthTotal, setPreviousMonthTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function load() {
        setLoading(true);

        const current = await getTotalSpendingByMonth(selectedMonth);
        const previousMonth = selectedMonth === 1 ? 12 : selectedMonth - 1;
        const previousYear =
          selectedMonth === 1
            ? new Date().getFullYear() - 1
            : new Date().getFullYear();

        const previous = await getTotalSpendingByMonth(
          previousMonth,
          previousYear,
        );

        if (isActive) {
          setCurrentMonthTotal(current);
          setPreviousMonthTotal(previous);
          setLoading(false);
        }
      }

      load();

      return () => {
        isActive = false;
      };
    }, [selectedMonth]),
  );

  return {
    currentMonthTotal,
    previousMonthTotal,
    loading,
  };
}
