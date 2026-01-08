export interface PieChartItem {
  value: number;
  color: string;
  text: string;
}

export function mapCategoryAnalyticsToPieData(
  chartData: {
    category_name: string;
    category_color: string;
    percentage: number;
  }[],
): PieChartItem[] {
  return chartData.map((item) => ({
    value: item.percentage,
    color: item.category_color,
    text: item.category_name,
  }));
}
