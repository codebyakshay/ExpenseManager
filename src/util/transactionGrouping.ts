import { formatTransactionDate } from "./date";
import { TransactionWithCategory } from "../types/transactionDataType";

/**
 * Groups raw transaction rows into SectionList format
 */
export function groupTransactionsByDate(
  data: TransactionWithCategory[],
): { title: string; data: TransactionWithCategory[] }[] {
  const grouped: Record<string, any[]> = {};

  data.forEach((item) => {
    const title = formatTransactionDate(item.transaction_timestamp);

    if (!grouped[title]) {
      grouped[title] = [];
    }

    grouped[title].push(item);
  });

  return Object.entries(grouped).map(([title, groupData]) => ({
    title,
    data: groupData,
  }));
}
