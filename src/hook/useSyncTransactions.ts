// src/hook/useSyncTransactions.ts
import { useState } from "react";
import { markExpensesAsSynced } from "../storage/expenseRepo";

import { TransactionWithCategory } from "../types/transactionDataType";
import { syncTransactions } from "../services/syncTransactionService";

export function useSyncTransactions() {
  const [isSyncing, setIsSyncing] = useState(false);

  async function sync(pendingTransactions: TransactionWithCategory[]) {
    if (isSyncing || pendingTransactions.length === 0) return;

    setIsSyncing(true);

    try {
      const response = await syncTransactions(pendingTransactions);

      if (response.synced_transaction_ids?.length) {
        await markExpensesAsSynced(response.synced_transaction_ids);
      }

      return response;
    } catch (err) {
      console.warn("Sync failed", err);
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }

  return {
    sync,
    isSyncing,
  };
}
