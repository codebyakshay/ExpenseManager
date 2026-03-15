import { useCallback, useState, useEffect, useMemo } from "react";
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

  const { monthTotal, chartData, topCategories } = useMemo(() => {
    const total = data.reduce((sum, c) => sum + Number(c.total_amount), 0);

    const chart = data.map((c) => ({
      ...c,
      percentage:
        total === 0 ? 0 : Number(((c.total_amount / total) * 100).toFixed(1)),
    }));

    return {
      monthTotal: total,
      chartData: chart,
      topCategories: chart.slice(0, 4),
    };
  }, [data]);

  return {
    chartData,
    topCategories,
    monthTotal,
    loading,
  };
}
