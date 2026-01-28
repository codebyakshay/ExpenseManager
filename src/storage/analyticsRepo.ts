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

export async function getCategoryAnalyticsByMonth(month: number) {
  const db = await openDatabase();

  const monthString = String(month).padStart(2, "0");

  const [result] = await db.executeSql(
    `
    SELECT
      c.id AS category_id,
      c.category_name,
      c.category_color,
      c.category_color_light,
      c.category_icon_name,
      SUM(e.amount) AS total_amount,
      COUNT(e.id) AS transaction_count
    FROM expenses e
    JOIN categories c ON e.category_id = c.id
    WHERE strftime('%m', e.transaction_timestamp / 1000, 'unixepoch') = ?
    GROUP BY c.id
    ORDER BY total_amount DESC;
    `,
    [monthString],
  );

  const rows = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
  }

  return rows;
}
