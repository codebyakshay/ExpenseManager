export function formatTimeFromTimestamp(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Returns formatted date and time separately
 * Example: date: "Oct 24, 2023", time: "08:42 AM"
 */
export function formatDetailedTimestamp(timestamp: number) {
  const date = new Date(timestamp);

  const dateString = date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  const timeString = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return {
    date: dateString,
    time: timeString,
  };
}
