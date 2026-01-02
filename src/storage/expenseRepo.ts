// src/storage/expenseRepo.ts

import { openDatabase } from "./database";

export async function addExpense(title: string, amount: number) {
  const db = await openDatabase();

  await db.executeSql(
    `INSERT INTO expenses (title, amount, created_at)
     VALUES (?, ?, ?);`,
    [title, amount, Date.now()],
  );
}

export async function getExpenses(page = 0, pageSize = 7) {
  const db = await openDatabase();
  const offset = page * pageSize;

  const [result] = await db.executeSql(
    `
    SELECT *
    FROM expenses
    ORDER BY created_at ASC
    LIMIT ? OFFSET ?;
    `,
    [pageSize, offset],
  );

  const rows: any[] = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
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

export async function updateExpense() {}
export async function deleteExpenseById(id: number) {}
