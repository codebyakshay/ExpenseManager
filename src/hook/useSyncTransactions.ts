// src/hook/useSyncTransactions.ts
import { useState, useCallback } from "react";
import {
  markExpensesAsSynced,
  markExpensesAsFailed,
} from "../storage/expenseRepo";
import { TransactionWithCategory } from "../types/transactionDataType";
import { syncTransactions } from "../services/syncTransactionService";
import { processAndUploadImage } from "../services/uploadService";
import { useAppStore } from "../store/useAppStore";

export function useSyncTransactions() {
  const [isSyncing, setIsSyncing] = useState(false);
  const setLastSyncTimestamp = useAppStore(
    (state) => state.setLastSyncTimestamp,
  );

  const sync = useCallback(
    async (pendingTransactions: TransactionWithCategory[]) => {
      if (isSyncing || pendingTransactions.length === 0) return;

      setIsSyncing(true);
      let validTransactions: any[] = [];

      try {
        const transactionsToSync = await Promise.all(
          pendingTransactions.map(async (transaction: any) => {
            if (
              !transaction.image_uri ||
              transaction.image_uri.startsWith("http")
            ) {
              return transaction;
            }

            try {
              const fileUrl = await processAndUploadImage(transaction);

              // If fileUrl is null, it means it was skipped (e.g., too large)
              return {
                ...transaction,
                image_uri: fileUrl || null,
              };
            } catch (uploadError) {
              console.error(
                `Upload failed for transaction ${transaction.local_transaction_id}`,
                uploadError,
              );

              // Mark as failed so it can be retried later
              await markExpensesAsFailed(transaction.local_transaction_id);
              return null;
            }
          }),
        );

        // Filter out failed transactions (nulls)
        validTransactions = transactionsToSync.filter((t) => t !== null);

        if (validTransactions.length === 0) {
          setIsSyncing(false);
          return;
        }

        const response = await syncTransactions(validTransactions);

        if (response.synced_transaction_ids?.length) {
          await markExpensesAsSynced(response.synced_transaction_ids);
          setLastSyncTimestamp(Date.now());
        }

        return response;
      } catch (err) {
        console.warn("Sync failed", err);
        // MARK FAILED: If the main sync request fails, mark these "valid" transactions as failed
        if (validTransactions.length > 0) {
          const idsToMarkFailed = validTransactions.map(
            (t) => t.local_transaction_id,
          );
          await markExpensesAsFailed(idsToMarkFailed);
        }
        throw err;
      } finally {
        setIsSyncing(false);
      }
    },
    [isSyncing],
  );

  return {
    sync,
    isSyncing,
  };
}
