import { CategoryDataType } from "../types/categoryDataType";
import { authFetch } from "./apiClient";

type SyncCategoriesResponse = {
  status: "ok" | "error";
  message: string;
  categories: CategoryDataType[];
};

export async function categoriesService(
  categories: CategoryDataType[],
): Promise<CategoryDataType[]> {
  if (!Array.isArray(categories) || categories.length === 0) {
    throw new Error("No categories provided for sync");
  }

  const response = await authFetch(
    `http://192.168.29.58:4000/api/categories/add`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ categories }),
    },
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Category sync failed: ${text}`);
  }

  const data = (await response.json()) as SyncCategoriesResponse;

  if (data.status !== "ok" || !Array.isArray(data.categories)) {
    throw new Error("Invalid response from category sync");
  }

  return data.categories;
}
