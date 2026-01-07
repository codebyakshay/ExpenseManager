import { useEffect, useState } from "react";

import { TransactionWithCategory } from "../types/transactionDataType";
import { getExpensesByMonthOnly } from "../storage/categoryRepo";

export function useMonthlyTransactions(selectedMonth: number) {
  const [data, setData] = useState<TransactionWithCategory[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setLoading(true);
      try {
        const result = await getExpensesByMonthOnly(selectedMonth);
        if (isMounted) setData(result);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [selectedMonth]);

  return { data, loading };
}
