// src/storage/database.ts

import SQLite from "react-native-sqlite-storage";

SQLite.enablePromise(true);

const DB_NAME = "expense_manager.db";
const DB_LOCATION = "default";

export async function openDatabase() {
  return SQLite.openDatabase({
    name: DB_NAME,
    location: DB_LOCATION,
  });
}
