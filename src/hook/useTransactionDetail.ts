import { useEffect, useState } from "react";
import { TransactionWithCategory } from "../types/transactionDataType";
import { getExpenseById } from "../storage/expenseRepo";

export function useTransactionDetail(transactionId: number) {
  const [transaction, setTransaction] =
    useState<TransactionWithCategory | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchTransaction = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Start both the data fetch and the 1-second timer
        const [data] = await Promise.all([
          getExpenseById(transactionId),
          new Promise((resolve) => setTimeout(resolve, 1000)), // Minimum 1 second
        ]);

        if (isMounted) {
          if (data) {
            setTransaction(data);
          } else {
            setError("Transaction not found");
          }
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError("Failed to load transaction");
          setIsLoading(false);
        }
      }
    };

    fetchTransaction();

    return () => {
      isMounted = false;
    };
  }, [transactionId]);

  return { transaction, isLoading, error };
}
