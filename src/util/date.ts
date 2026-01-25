//

import { MONTH } from "../MockData/Months";

export const MONTHS_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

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

export function getDateRangeByOption(optionKey: number): {
  startTime: number;
  endTime: number;
} {
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  ).getTime();

  switch (optionKey) {
    case 1: // Yesterday
      return {
        startTime: startOfToday - 24 * 60 * 60 * 1000,
        endTime: startOfToday - 1,
      };
    case 2: // Today
      return {
        startTime: startOfToday,
        endTime: now.getTime(),
      };
    case 3: // This Week
      const dayOfWeek = now.getDay(); // 0 is Sunday, 1 is Monday...
      const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Assuming Monday is start of week
      const startOfWeek = new Date(
        startOfToday - diffToMonday * 24 * 60 * 60 * 1000,
      ).getTime();
      return {
        startTime: startOfWeek,
        endTime: now.getTime(),
      };
    case 4: // This Month
      const startOfMonth = new Date(
        now.getFullYear(),
        now.getMonth(),
        1,
      ).getTime();
      return {
        startTime: startOfMonth,
        endTime: now.getTime(),
      };
    default:
      return {
        startTime: startOfToday,
        endTime: now.getTime(),
      };
  }
}
export function formatReportPeriod(startTime: number, endTime: number): string {
  const startDate = new Date(startTime);
  const endDate = new Date(endTime);

  const startDay = startDate.getDate();
  const startMonth = MONTHS_SHORT[startDate.getMonth()];
  const startYear = startDate.getFullYear();

  const endDay = endDate.getDate();
  const endMonth = MONTHS_SHORT[endDate.getMonth()];
  const endYear = endDate.getFullYear();

  // Same Day: "25.JAN.2026"
  if (
    startDay === endDay &&
    startDate.getMonth() === endDate.getMonth() &&
    startYear === endYear
  ) {
    return `${startDay}.${startMonth}.${startYear}`;
  }

  // Same Month/Year: "24.JAN - 28.JAN.2026"
  return `${startDay}.${startMonth} - ${endDay}.${endMonth}.${endYear}`;
}
