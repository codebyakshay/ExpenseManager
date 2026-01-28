import { openDatabase } from "./database";

export async function initDatabase() {
  const db = await openDatabase();

  // Always enable FK constraints
  await db.executeSql(`PRAGMA foreign_keys = ON;`);

  // Categories table
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_name TEXT NOT NULL,
      category_icon_name TEXT,
      category_color TEXT,
      category_color_light TEXT,
      created_at INTEGER NOT NULL
    );
  `);

  // Migration: Add category_color_light column if it doesn't exist
  try {
    await db.executeSql(`
      ALTER TABLE categories ADD COLUMN category_color_light TEXT;
    `);
  } catch (error) {
    // Column already exists, ignore error
  }

  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      
      local_transaction_id TEXT NOT NULL UNIQUE,

      vendor_name TEXT NOT NULL,
      amount REAL NOT NULL,
      image_uri TEXT,
      note TEXT,
      category_id INTEGER NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      transaction_timestamp INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);

  await db.executeSql(`
    CREATE INDEX IF NOT EXISTS idx_expenses_transaction_time
    ON expenses(transaction_timestamp);
  `);

  await db.executeSql(`
    CREATE INDEX IF NOT EXISTS idx_expenses_category
    ON expenses(category_id);
  `);

  return db;
}
