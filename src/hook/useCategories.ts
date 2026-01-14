import { useCallback, useEffect, useState } from "react";
import { getCategories } from "../storage/categoryRepo";
import { CategoryDataType } from "../types/categoryDataType";
import { useFocusEffect } from "@react-navigation/native";

export function useCategories() {
  const [categories, setCategories] = useState<CategoryDataType[]>([]);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;

      async function load() {
        setLoading(true);
        try {
          const data = await getCategories();
          if (mounted) setCategories(data);
        } finally {
          setLoading(false);
        }
      }

      load();
      return () => {
        mounted = false;
      };
    }, []),
  );

  return { categories, loading };
}
