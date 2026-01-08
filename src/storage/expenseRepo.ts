// src/storage/expenseRepo.ts

import {
  TransactionPayloadType,
  TransactionWithCategory,
} from "../types/transactionDataType";

import { openDatabase } from "./database";

export async function addExpense(payload: TransactionPayloadType) {
  const db = await openDatabase();

  await db.executeSql(
    `
    INSERT INTO expenses (
      vendor_name,
      amount,
      image_uri,
      note,
      category_id,
      transaction_timestamp,
      created_at,
      sync_status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    `,
    [
      payload.vendorName,
      payload.amount,
      payload.image_uri,
      payload.note ?? null,
      payload.category_id,
      payload.transaction_timestamp,
      Date.now(),
      "pending",
    ],
  );
}

export async function updateExpenseSyncStatus(
  expenseId: number,
  syncStatus: "pending" | "synced" | "failed",
) {
  const db = await openDatabase();

  await db.executeSql(
    `
    UPDATE expenses
    SET sync_status = ?
    WHERE id = ?;
    `,
    [syncStatus, expenseId],
  );
}

export async function getExpenses(
  page = 0,
  pageSize = 20,
): Promise<TransactionWithCategory[]> {
  const db = await openDatabase();
  const offset = page * pageSize;

  const [result] = await db.executeSql(
    `
  SELECT
    e.id,
    e.vendor_name,
    e.amount,
    e.image_uri,
    e.note,
    e.transaction_timestamp,
    e.created_at,
    e.sync_status,
    c.id AS category_id,
    c.category_name,
    c.category_icon_name,
    c.category_color
  FROM expenses e
  JOIN categories c ON e.category_id = c.id
  ORDER BY e.transaction_timestamp DESC
  LIMIT ? OFFSET ?;
  `,
    [pageSize, offset],
  );

  const rows: TransactionWithCategory[] = [];

  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i) as TransactionWithCategory);
  }

  return rows;
}

export async function resetExpenses(): Promise<void> {
  const db = await openDatabase();

  // Remove all rows
  await db.executeSql("DELETE FROM expenses;");

  // Reset AUTOINCREMENT counter
  await db.executeSql("DELETE FROM sqlite_sequence WHERE name = 'expenses';");
}
