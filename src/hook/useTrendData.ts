// src/hook/useTrendData.ts

import { useMemo } from "react";
import { TransactionWithCategory } from "../types/transactionDataType";
import { TimeRange } from "../screen/AnalyticScreen/AnalyticScreen";

interface GraphDataPoint {
  value: number;
  label: string;
}

export function useTrendData(
  transactions: TransactionWithCategory[],
  timeRange: TimeRange,
) {
  return useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { graphData: [], totalAmount: 0 };
    }

    // Calculate total amount spent
    const totalAmount = transactions.reduce((acc, tx) => acc + tx.amount, 0);

    // 1. Group by day of the month
    const dailyMap: { [day: number]: number } = {};
    transactions.forEach((tx) => {
      const date = new Date(tx.transaction_timestamp);
      const day = date.getDate();
      dailyMap[day] = (dailyMap[day] || 0) + tx.amount;
    });

    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    // Derive month/year from data if possible
    let dataMonth = currentMonth;
    let dataYear = currentYear;
    if (transactions.length > 0) {
      const firstDate = new Date(transactions[0].transaction_timestamp);
      dataMonth = firstDate.getMonth() + 1;
      dataYear = firstDate.getFullYear();
    }

    let maxDay;
    if (dataMonth === currentMonth && dataYear === currentYear) {
      maxDay = now.getDate();
    } else {
      maxDay = new Date(dataYear, dataMonth, 0).getDate();
    }

    const dailyData: { day: number; total: number }[] = [];
    for (let i = 1; i <= maxDay; i++) {
      dailyData.push({
        day: i,
        total: dailyMap[i] || 0,
      });
    }

    let graphData: GraphDataPoint[] = [];

    if (timeRange === "daily") {
      graphData = dailyData.map((item) => ({
        value: item.total,
        label: `D${item.day}`,
      }));
    } else {
      // 2. Weekly grouping logic
      let currentWeekTotal = 0;
      let weekCounter = 1;

      dailyData.forEach((item, index) => {
        currentWeekTotal += item.total;
        if ((index + 1) % 7 === 0 || index === dailyData.length - 1) {
          graphData.push({
            value: currentWeekTotal,
            label: `W${weekCounter}`,
          });
          currentWeekTotal = 0;
          weekCounter++;
        }
      });
    }

    return { graphData, totalAmount };
  }, [transactions, timeRange]);
}
