import { useEffect, useState } from "react";
import { getTotalSpendingByMonth } from "../storage/analyticsRepo";

export function useMonthlySpending(selectedMonth: number) {
  const [currentMonthTotal, setCurrentMonthTotal] = useState(0);
  const [previousMonthTotal, setPreviousMonthTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setLoading(true);

      const current = await getTotalSpendingByMonth(selectedMonth);
      const previous =
        selectedMonth === 1
          ? await getTotalSpendingByMonth(12)
          : await getTotalSpendingByMonth(selectedMonth - 1);

      if (isMounted) {
        setCurrentMonthTotal(current);
        setPreviousMonthTotal(previous);
        setLoading(false);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [selectedMonth]);

  return {
    currentMonthTotal,
    previousMonthTotal,
    loading,
  };
}
