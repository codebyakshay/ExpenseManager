import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getCategoryAnalyticsByMonth } from "../storage/analyticsRepo";

export function useCategoryAnalytics(month: number) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function load() {
        setLoading(true);
        const result = await getCategoryAnalyticsByMonth(month);
        if (isActive) {
          setData(result);
          setLoading(false);
        }
      }

      load();

      return () => {
        isActive = false;
      };
    }, [month]),
  );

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
