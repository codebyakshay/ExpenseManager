import { useCallback, useState, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getCategoryAnalyticsByMonth } from "../storage/analyticsRepo";
import { useAppStore } from "../store/useAppStore";

export function useCategoryAnalytics(month: number) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const dataUpdateTicket = useAppStore((state) => state.dataUpdateTicket);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await getCategoryAnalyticsByMonth(month);
    setData(result);
    setLoading(false);
  }, [month]);

  // Initial load + refresh on data change
  useEffect(() => {
    load();
  }, [load, dataUpdateTicket]);

  const monthTotal = data.reduce((sum, c) => sum + Number(c.total_amount), 0);

  const chartData = data.map((c) => ({
    ...c,
    percentage:
      monthTotal === 0
        ? 0
        : Number(((c.total_amount / monthTotal) * 100).toFixed(1)),
  }));

  const topCategories = chartData.slice(0, 4);

  return {
    chartData,
    topCategories,
    monthTotal,
    loading,
  };
}
