// src/services/syncTransactionService.ts

import { authFetch } from "./apiClient";

export async function syncTransactions(transactions: any[]) {
  const res = await authFetch(
    "http://192.168.29.58:4000/api/transactions/sync",
    {
      method: "POST",
      body: JSON.stringify({ transactions }),
    },
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Sync failed");
  }

  return res.json();
}
