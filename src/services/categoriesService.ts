import { API_URL } from "@env";
import { CategoryDataType } from "../types/categoryDataType";
import { authFetch } from "./apiClient";

type SyncCategoriesResponse = {
  status: "ok" | "error";
  message: string;
  categories: CategoryDataType[];
};

export type GetCategoriesResponse = {
  status: "ok" | "error";
  total: number;
  categories: CategoryDataType[];
};

export async function categoriesService(
  categories: CategoryDataType[],
): Promise<CategoryDataType[]> {
  if (!Array.isArray(categories) || categories.length === 0) {
    throw new Error("No categories provided for sync");
  }

  const response = await authFetch(`${API_URL}/api/categories/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ categories }),
  });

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

export async function fetchBackendCategories(): Promise<GetCategoriesResponse> {
  const response = await authFetch(`${API_URL}/api/categories`, {
    method: "GET",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Failed to fetch backend categories: ${text}`);
  }

  return (await response.json()) as GetCategoriesResponse;
}
