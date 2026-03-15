// src/storage/database.ts

import SQLite from "react-native-sqlite-storage";

SQLite.enablePromise(true);

const DB_NAME = "expense_manager.db";
const DB_LOCATION = "default";

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function openDatabase() {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabase({
      name: DB_NAME,
      location: DB_LOCATION,
    });
  }
  return dbInstance;
}
