import { openDatabase } from "./database";

export async function initDatabase() {
  const db = await openDatabase();

  // Categories table
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_name TEXT NOT NULL,
      category_icon_name TEXT,
      category_color TEXT,
      created_at INTEGER NOT NULL
    );
  `);

  // Expenses table
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category_id INTEGER,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);

  return db;
}
