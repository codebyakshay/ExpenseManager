import { useState } from "react";
import { TransactionPayloadType } from "../types/transactionDataType";
import { addExpense } from "../storage/expenseRepo";
import { ImageObject } from "@dariyd/react-native-document-scanner";

type UseAddTransactionParams = {
  imageData: ImageObject | null;
  amountSpent: string | null;
  vendorName: string | null;
  transactionDateTime: Date;
  selectedCategory: number | undefined;
  note?: string;
  clearForm: () => void;
};

export function useAddTransaction({
  imageData,
  amountSpent,
  vendorName,
  transactionDateTime,
  selectedCategory,
  note,
  clearForm,
}: UseAddTransactionParams) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    if (isSubmitting) return;

    const parsedAmount = Number(amountSpent);

    // ✅ Validation
    if (!imageData) return;
    if (!amountSpent || amountSpent.trim() === "") return;
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;
    if (!vendorName || vendorName.trim() === "") return;
    if (
      !(transactionDateTime instanceof Date) ||
      isNaN(transactionDateTime.getTime())
    )
      return;
    if (selectedCategory === undefined) return;

    setIsSubmitting(true);

    try {
      const payload: TransactionPayloadType = {
        image_uri: imageData.uri,
        amount: parsedAmount,
        vendorName,
        transaction_timestamp: transactionDateTime.getTime(),
        category_id: selectedCategory,
        note,
      };

      await addExpense(payload);
      clearForm();
    } catch (err) {
      console.warn(err);
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    submit,
    isSubmitting,
  };
}
