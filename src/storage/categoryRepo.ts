// src/storage/categoryRepo.ts

import { CategoryIconName } from "../constant/CATEGORYICONS";
import { openDatabase } from "./database";

export type CategoryInput = {
  categoryName: string;
  iconName: CategoryIconName;
  iconColor: string;
};

export async function createCategory(input: CategoryInput | CategoryInput[]) {
  const db = await openDatabase();

  const categories = Array.isArray(input) ? input : [input];

  const insertQuery = `
    INSERT INTO categories 
    (category_name, category_icon_name, category_color, created_at)
    VALUES (?, ?, ?, ?)
  `;

  for (const item of categories) {
    await db.executeSql(insertQuery, [
      item.categoryName,
      item.iconName,
      item.iconColor,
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
