import { useCallback } from "react";
import { generatePDF } from "react-native-html-to-pdf";
import { useAppStore } from "../store/useAppStore";
import { TransactionWithCategory } from "../types/transactionDataType";
import { formatTransactionDate } from "../util/date";
import { pdfTemplate } from "../util/pdfTemplate";

export const useGeneratePdf = () => {
  const { FullName, currencyData } = useAppStore();

  const generatePdf = useCallback(
    async (data: TransactionWithCategory[], reportPeriod: string) => {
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

        // 4. Generate PDF
        const options = {
          html: finalHtml,
          fileName: `ExpenseReport_${Date.now()}`,
          directory: "Documents",
        };

        const file = await generatePDF(options);
        console.log("PDF Generated at:", file.filePath);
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
