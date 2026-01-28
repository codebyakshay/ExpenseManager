// src/storage/categoryRepo.ts

import { CategoryDataType } from "../types/categoryDataType";
import { openDatabase } from "./database";
import { mmkv } from "./mmkv";
import { categoryData } from "../MockData/CATEGORY";
import {
  categoriesService,
  fetchBackendCategories,
} from "../services/categoriesService";

export async function createCategory(
  input: CategoryDataType | CategoryDataType[],
) {
  const db = await openDatabase();

  const categories = Array.isArray(input) ? input : [input];

  const insertQuery = `
    INSERT INTO categories 
    (category_name, category_icon_name, category_color, category_color_light, created_at)
    VALUES (?, ?, ?, ?, ?)
  `;

  for (const item of categories) {
    await db.executeSql(insertQuery, [
      item.category_name,
      item.category_icon_name,
      item.category_color,
      item.category_color_light,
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

export async function deleteAllCategories() {
  const db = await openDatabase();
  await db.executeSql(`DELETE FROM categories;`);
}

export async function seedLocalCategories() {
  const hasSeededLocal = mmkv.getBoolean("has_seeded_local");
  if (!hasSeededLocal) {
    try {
      const db = await openDatabase();
      const [result] = await db.executeSql(
        "SELECT COUNT(*) as count FROM categories",
      );
      const count = result.rows.item(0).count;

      if (count > 0) {
        // Database already has data, sync the flag and skip insert
        console.warn(
          "Categories already exist in DB. Skipping seed and updating flag.",
        );
        mmkv.set("has_seeded_local", true);
      } else {
        // Database is empty, proceed with seed
        await createCategory(categoryData);
        mmkv.set("has_seeded_local", true);
      }
    } catch (e) {
      console.error("Local category seeding failed:", e);
    }
  }
}

export async function seedCategoriesToBackend() {
  // 2. Backend Sync (Requires Auth)
  const hasSyncedBackend = mmkv.getBoolean("has_synced_backend");
  if (!hasSyncedBackend) {
    const deviceId = mmkv.getString("device_id");
    const rootKey = mmkv.getString("root_key");

    if (!deviceId || !rootKey) {
      console.error("Backend category sync skipped: Missing auth credentials.");
      return;
    }

    try {
      const backendInfo = await fetchBackendCategories();
      if (backendInfo.status === "ok" && backendInfo.total === 0) {
        console.log("Backend empty, syncing categories...");
        const localCategories = await getCategories();
        await categoriesService(localCategories);
      } else {
        console.log(
          `Backend already has ${backendInfo.total} categories. Skipping sync.`,
        );
      }
      mmkv.set("has_synced_backend", true);
    } catch (error) {
      console.error("Backend category sync failed:", error);
    }
  }
}
