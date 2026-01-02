import { formatTransactionDate } from "./date";

export function groupTransactionsByDate(data: any[]) {
  const grouped: Record<string, any[]> = {};

  data.forEach((item) => {
    const label = formatTransactionDate(item.transactionDateAndTime);

    if (!grouped[label]) {
      grouped[label] = [];
    }

    grouped[label].push(item);
  });

  return Object.entries(grouped).map(([title, data]) => ({
    title,
    data,
  }));
}
