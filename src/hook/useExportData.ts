import { useState } from "react";
import { formatTransactionDate, getDateRangeByOption } from "../util/date";
import { getExpensesByDateRange } from "../storage/expenseRepo";
import { TransactionWithCategory } from "../types/transactionDataType";
import { useGeneratePdf } from "./useGeneratePdf";

export const useExportData = () => {
  const [loading, setLoading] = useState(false);
  const { generatePdf } = useGeneratePdf();

  const startExport = async (
    timeRangeOption: number,
    exportFormatOption: number,
  ): Promise<TransactionWithCategory[] | undefined> => {
    setLoading(true);
    try {
      // 1. Get calculating dates based on segment selection
      const { startTime, endTime } = getDateRangeByOption(timeRangeOption);

      // 2. Fetch the data from the repository
      const data = await getExpensesByDateRange(startTime, endTime);

      console.log("data", data);

      console.log("Fetched data for export:", data.length, "records");
      console.log("Export Format Selected:", exportFormatOption);

      if (exportFormatOption === 1) {
        // PDF Format
        const periodString = `${formatTransactionDate(
          startTime,
        )} to ${formatTransactionDate(endTime)}`;
        const filePath = await generatePdf(data, periodString);
        console.log("Exported PDF to:", filePath);
      }

      return data;
    } catch (error) {
      console.error("Export process failed:", error);
      return undefined;
    } finally {
      setLoading(true); // Keeping it loading or false? Usually false, but following the flow "that far"
      setLoading(false);
    }
  };

  return {
    startExport,
    loading,
  };
};
