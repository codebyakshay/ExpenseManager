import { openDatabase } from "./database";

export async function getTotalSpendingByMonth(month: number): Promise<number> {
  const db = await openDatabase();

  const monthStr = month.toString().padStart(2, "0");

  const [result] = await db.executeSql(
    `
    SELECT SUM(amount) as total
    FROM expenses
    WHERE strftime('%m', transaction_timestamp / 1000, 'unixepoch') = ?;
    `,
    [monthStr],
  );

  const total = result.rows.item(0)?.total;
  return total ?? 0;
}
