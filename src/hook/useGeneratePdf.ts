import { useCallback } from "react";
import RNHTMLtoPDF from "react-native-html-to-pdf";
import { useAppStore } from "../store/useAppStore";
import { TransactionWithCategory } from "../types/transactionDataType";
import { formatTransactionDate, MONTHS_SHORT } from "../util/date";
import { pdfTemplate } from "../util/pdfTemplate";

/**
 * Formats date range for filename: "12.OCT" or "12.OCT-14.OCT"
 */
const formatFilenameDateRange = (startDate: Date, endDate: Date): string => {
  const startDay = startDate.getDate();
  const startMonth = MONTHS_SHORT[startDate.getMonth()];
  const endDay = endDate.getDate();
  const endMonth = MONTHS_SHORT[endDate.getMonth()];

  // Check if it's the same day
  if (
    startDate.getFullYear() === endDate.getFullYear() &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getDate() === endDate.getDate()
  ) {
    return `${startDay}.${startMonth}`;
  }

  return `${startDay}.${startMonth}-${endDay}.${endMonth}`;
};

export const useGeneratePdf = () => {
  const FullName = useAppStore((state) => state.FullName);
  const currencyData = useAppStore((state) => state.currencyData);

  const generatePdf = useCallback(
    async (
      data: TransactionWithCategory[],
      reportPeriod: string,
      startDate: Date,
      endDate: Date,
    ) => {
      try {
        // 1. Use the embedded HTML template
        let htmlTemplate = pdfTemplate;

        // 2. Prepare Data
        const totalSpending = data.reduce((sum, item) => sum + item.amount, 0);
        const currencySymbol = currencyData?.currencySymb || "$";

        const transactionRows = data
          .map((item, index) => {
            const dateStr = formatTransactionDate(item.transaction_timestamp);
            return `
            <tr>
              <td>${index + 1}</td>
              <td>${dateStr}</td>
              <td>${item.vendor_name}</td>
              <td>${currencySymbol}${item.amount.toFixed(2)}</td>
              <td>${item.category_name}</td>
              <td>${item.note || "-"}</td>
            </tr>
          `;
          })
          .join("");

        // 3. Replace Placeholders
        let finalHtml = htmlTemplate
          .replace("{{USER_NAME}}", FullName || "User")
          .replace("{{REPORT_PERIOD}}", reportPeriod)
          .replace(
            "{{TOTAL_SPENDING}}",
            `${currencySymbol}${totalSpending.toLocaleString()}`,
          )
          .replace("{{TOTAL_TRANSACTIONS}}", data.length.toString())
          .replace("{{TRANSACTION_ROWS}}", transactionRows)
          .replace(
            "{{FINAL_TOTAL}}",
            `${currencySymbol}${totalSpending.toLocaleString()}`,
          );

        // 4. Generate PDF using old API (v0.12.0)
        const dateRange = formatFilenameDateRange(startDate, endDate);
        const options = {
          html: finalHtml,
          fileName: `ExpenseReport_${dateRange}`,
          directory: "Documents",
        };

        const file = await RNHTMLtoPDF.convert(options);
        return file.filePath;
      } catch (error) {
        console.error("Failed to generate PDF:", error);
        return null;
      }
    },
    [FullName, currencyData],
  );

  return { generatePdf };
};
