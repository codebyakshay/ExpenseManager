// src/services/syncTransactionService.ts

import { API_URL } from "@env";
import { authFetch } from "./apiClient";

export async function syncTransactions(transactions: any[]) {
  const res = await authFetch(`${API_URL}/api/transactions/sync`, {
    method: "POST",
    body: JSON.stringify({ transactions }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Sync failed");
  }

  return res.json();
}
