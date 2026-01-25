import { useState } from "react";
import { Alert, Platform } from "react-native";
import Share from "react-native-share";
import { formatReportPeriod, getDateRangeByOption } from "../util/date";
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
      console.log("Export Format Selected:", exportFormatOption);

      // 3. Check if data is empty
      if (data.length === 0) {
        Alert.alert(
          "No Transactions",
          "No transactions found for the selected date range.",
          [{ text: "OK" }],
        );
        return undefined;
      }

      if (exportFormatOption === 1) {
        // PDF Format
        const periodString = formatReportPeriod(startTime, endTime);

        const filePath = await generatePdf(
          data,
          periodString,
          new Date(startTime),
          new Date(endTime),
        );

        // 4. Share the PDF so user can choose where to save
        if (filePath) {
          await Share.open({
            url: Platform.OS === "ios" ? filePath : `file://${filePath}`,
            type: "application/pdf",
            title: "Expense Report",
          });
        }
      }

      return data;
    } catch (error) {
      console.error("Export process failed:", error);
      return undefined;
    } finally {
      setLoading(false);
    }
  };

  return {
    startExport,
    loading,
  };
};
