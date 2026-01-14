import { useCallback, useEffect, useState } from "react";
import { getCategories } from "../storage/categoryRepo";
import { CategoryDataType } from "../types/categoryDataType";

export function useCategories() {
  const [categories, setCategories] = useState<CategoryDataType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        const data = await getCategories();
        if (mounted) {
          setCategories(data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  return { categories, loading };
}
