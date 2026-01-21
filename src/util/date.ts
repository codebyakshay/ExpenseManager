//

import { MONTH } from "../MockData/Months";

export function formatTransactionDate(timestamp: number): string {
  const inputDate = new Date(timestamp);
  const today = new Date();

  // Normalize both to midnight
  const inputMidnight = new Date(
    inputDate.getFullYear(),
    inputDate.getMonth(),
    inputDate.getDate(),
  );

  const todayMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const diffInDays =
    (todayMidnight.getTime() - inputMidnight.getTime()) / (1000 * 60 * 60 * 24);

  // ✅ Today
  if (diffInDays === 0) {
    return "Today";
  }

  // ✅ Yesterday
  if (diffInDays === 1) {
    return "Yesterday";
  }

  const day = inputDate.getDate();
  const month = inputDate.toLocaleString("default", { month: "long" });
  const year = inputDate.getFullYear();

  const currentYear = today.getFullYear();

  // ✅ Same year → "12 March"
  if (year === currentYear) {
    return `${day} ${month}`;
  }

  // ✅ Different year → "12-03-2023"
  const paddedDay = String(day).padStart(2, "0");
  const paddedMonth = String(inputDate.getMonth() + 1).padStart(2, "0");

  return `${paddedDay}-${paddedMonth}-${year}`;
}

export function getMonthNameFromNumber(monthNumber: number): string {
  return (
    MONTH.find((m) => m.value === monthNumber)?.monthName ?? "Invalid month"
  );
}

export function formatRelativeTime(timestamp: number | null): string {
  if (!timestamp) return "Never";

  const now = Date.now();
  const diffInSeconds = Math.floor((now - timestamp) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  }

  const minutes = diffInSeconds / 60;
  if (minutes < 60) {
    return `${minutes.toFixed(1)} minutes ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} hours ago`;
  }

  return formatTransactionDate(timestamp);
}
