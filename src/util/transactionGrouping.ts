/**
 * Formats a timestamp into:
 * - "Today"
 * - "Yesterday"
 * - "DD MMM" (same year)
 * - "DD MMM YYYY" (different year)
 */
export function formatTransactionDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();

  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  const startOfThatDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const diffInDays =
    (startOfToday.getTime() - startOfThatDay.getTime()) / (1000 * 60 * 60 * 24);

  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "Yesterday";

  const sameYear = date.getFullYear() === now.getFullYear();

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}

/**
 * Groups raw transaction rows into SectionList format
 */
export function groupTransactionsByDate(
  data: any[],
): { title: string; data: any[] }[] {
  const grouped: Record<string, any[]> = {};

  data.forEach((item) => {
    const title = formatTransactionDate(item.transaction_timestamp);

    if (!grouped[title]) {
      grouped[title] = [];
    }

    grouped[title].push(item);
  });

  return Object.entries(grouped).map(([title, data]) => ({
    title,
    data,
  }));
}
