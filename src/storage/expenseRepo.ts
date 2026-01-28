// src/storage/expenseRepo.ts

import {
  TransactionPayloadType,
  TransactionWithCategory,
} from "../types/transactionDataType";
import uuid from "react-native-uuid";

import { openDatabase } from "./database";

export async function addExpense(payload: TransactionPayloadType) {
  const db = await openDatabase();
  const localTransactionId = uuid.v4();
  await db.executeSql(
    `
    INSERT INTO expenses (
      local_transaction_id,
      vendor_name,
      amount,
      image_uri,
      note,
      category_id,
      transaction_timestamp,
      created_at,
      sync_status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
    `,
    [
      localTransactionId,
      payload.vendorName,
      payload.amount,

      payload.image_uri ?? null,
      payload.note ?? null,

      payload.category_id,
      payload.transaction_timestamp,
      Date.now(),
      "pending",
    ],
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
    e.local_transaction_id,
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
    c.category_color,
    c.category_color_light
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

export async function markExpensesAsSynced(
  localTransactionIds: string | string[],
) {
  // Normalize to array
  const ids = Array.isArray(localTransactionIds)
    ? localTransactionIds
    : [localTransactionIds];

  if (ids.length === 0) return;

  const db = await openDatabase();
  const placeholders = ids.map(() => "?").join(",");

  await db.executeSql(
    `
    UPDATE expenses
    SET sync_status = 'synced'
    WHERE local_transaction_id IN (${placeholders});
    `,
    ids,
  );
}

export async function markExpensesAsFailed(
  localTransactionIds: string | string[],
) {
  // Normalize to array
  const ids = Array.isArray(localTransactionIds)
    ? localTransactionIds
    : [localTransactionIds];

  if (ids.length === 0) return;

  const db = await openDatabase();
  const placeholders = ids.map(() => "?").join(",");

  await db.executeSql(
    `
    UPDATE expenses
    SET sync_status = 'failed'
    WHERE local_transaction_id IN (${placeholders});
    `,
    ids,
  );
}

export async function getPendingExpenses(): Promise<any[]> {
  const db = await openDatabase();

  const [result] = await db.executeSql(
    `
    SELECT
      local_transaction_id,
      vendor_name,
      amount,
      image_uri,
      category_id,
      transaction_timestamp,
      note
    FROM expenses
    WHERE sync_status IN ('pending', 'failed');
    `,
  );

  const rows = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
  }

  return rows;
}

export async function getPendingExpensesCount(): Promise<number> {
  const db = await openDatabase();

  const [result] = await db.executeSql(
    "SELECT COUNT(*) as count FROM expenses WHERE sync_status IN ('pending', 'failed');",
  );
  return result.rows.item(0).count;
}

export async function getExpensesByMonthOnly(
  month: number,
  page = 0,
  pageSize = 20,
) {
  const db = await openDatabase();
  const offset = page * pageSize;

  const monthString = month.toString().padStart(2, "0"); // 1 → "01"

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
      c.category_color,
      c.category_color_light
    FROM expenses e
    JOIN categories c ON e.category_id = c.id
    WHERE strftime('%m', e.transaction_timestamp / 1000, 'unixepoch') = ?
    ORDER BY e.transaction_timestamp DESC
    LIMIT ? OFFSET ?;
    `,
    [monthString, pageSize, offset],
  );

  const rows = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
  }

  return rows;
}

export async function getExpensesByDateRange(
  startTime: number,
  endTime: number,
): Promise<TransactionWithCategory[]> {
  const db = await openDatabase();

  const [result] = await db.executeSql(
    `
    SELECT
      e.id,
      e.local_transaction_id,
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
      c.category_color,
      c.category_color_light
    FROM expenses e
    JOIN categories c ON e.category_id = c.id
    WHERE e.transaction_timestamp BETWEEN ? AND ?
    ORDER BY e.transaction_timestamp DESC;
    `,
    [startTime, endTime],
  );

  const rows: TransactionWithCategory[] = [];

  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i) as TransactionWithCategory);
  }

  return rows;
}

export async function getExpenseById(
  id: number,
): Promise<TransactionWithCategory | null> {
  const db = await openDatabase();

  const [result] = await db.executeSql(
    `
    SELECT
      e.id,
      e.local_transaction_id,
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
      c.category_color,
      c.category_color_light
    FROM expenses e
    JOIN categories c ON e.category_id = c.id
    WHERE e.id = ?;
    `,
    [id],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows.item(0) as TransactionWithCategory;
}
