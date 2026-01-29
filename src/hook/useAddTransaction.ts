import { useState } from "react";
import { TransactionPayloadType } from "../types/transactionDataType";
import { addExpense } from "../storage/expenseRepo";
import { ImageObject } from "@dariyd/react-native-document-scanner";
import { useAppStore } from "../store/useAppStore";

type UseAddTransactionParams = {
  imageData?: ImageObject | null;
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
  const refreshData = useAppStore((state) => state.refreshData);

  const parsedAmount = Number(amountSpent);

  const isFormValid =
    !!amountSpent &&
    !isNaN(parsedAmount) &&
    parsedAmount > 0 &&
    !!vendorName &&
    vendorName.trim() !== "" &&
    selectedCategory !== undefined &&
    transactionDateTime instanceof Date &&
    !isNaN(transactionDateTime.getTime());

  async function submit() {
    if (isSubmitting || !isFormValid) return;

    if (!amountSpent || amountSpent.trim() === "") {
      console.warn("Missing amountSpent");
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      console.warn("Invalid parsedAmount", parsedAmount);
      return;
    }
    if (!vendorName || vendorName.trim() === "") {
      console.warn("Missing vendorName");
      return;
    }
    if (
      !(transactionDateTime instanceof Date) ||
      isNaN(transactionDateTime.getTime())
    ) {
      console.warn("Invalid transactionDateTime", transactionDateTime);
      return;
    }
    if (selectedCategory === undefined) {
      console.warn("Missing selectedCategory");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: TransactionPayloadType = {
        image_uri: imageData?.uri,
        amount: parsedAmount,
        vendorName,
        transaction_timestamp: transactionDateTime.getTime(),
        category_id: selectedCategory,
        note,
      };

      await addExpense(payload);
      refreshData();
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
    isFormValid,
  };
}
