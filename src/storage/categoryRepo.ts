// src/storage/categoryRepo.ts

import { CategoryDataType } from "../types/categoryDataType";
import { openDatabase } from "./database";

export async function createCategory(
  input: CategoryDataType | CategoryDataType[],
) {
  const db = await openDatabase();

  const categories = Array.isArray(input) ? input : [input];

  const insertQuery = `
    INSERT INTO categories 
    (category_name, category_icon_name, category_color, created_at)
    VALUES (?, ?, ?, ?)
  `;

  for (const item of categories) {
    await db.executeSql(insertQuery, [
      item.category_name,
      item.category_icon_name,
      item.category_color,
      Date.now(),
    ]);
  }
}

export async function getCategories() {
  //

  const db = await openDatabase();

  const [result] = await db.executeSql(
    `SELECT * FROM categories ORDER BY id ASC`,
  );

  const rows: any[] = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
  }

  return rows;
}

export async function getExpensesByMonthOnly(month: number) {
  const db = await openDatabase();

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
      c.id as category_id,
      c.category_name,
      c.category_icon_name,
      c.category_color
    FROM expenses e
    JOIN categories c ON e.category_id = c.id
    WHERE strftime('%m', e.transaction_timestamp / 1000, 'unixepoch') = ?
    ORDER BY e.transaction_timestamp DESC;
    `,
    [monthString],
  );

  const rows = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
  }

  return rows;
}

export async function getCategoryById(categoryId: number) {
  const db = await openDatabase();

  const [result] = await db.executeSql(
    `SELECT * FROM categories WHERE id = ?`,
    [categoryId],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows.item(0);
}

export async function deleteAllCategory() {
  //

  const db = await openDatabase();
  db.executeSql(`DROP TABLE IF EXISTS categories`);
}
