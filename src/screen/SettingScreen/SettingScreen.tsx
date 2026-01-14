import { Alert, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import MainScreen from "../../component/MainScreen/MainScreen";
import Button from "../../component/Button/Button";
import {
  createCategory,
  deleteAllCategories,
  getCategories,
} from "../../storage/categoryRepo";
import { categoryData } from "../../MockData/CATEGORY";
import { categoriesService } from "../../services/categoriesService";

export default function SettingScreen() {
  const [loading, setLoading] = useState<boolean>(false);

  async function deleteDategory() {
    await deleteAllCategories();
    console.log("deleted");
  }

  async function getCategory() {
    const result = await getCategories();

    console.log("result", result);
  }

  async function addCategory() {
    setLoading(true);
    console.log("done2");
    await createCategory(categoryData);
    console.log("done1");
    setLoading(false);
  }

  async function addCategoriesToBackend() {
    try {
      setLoading(true);

      const syncedCategories = await categoriesService(categoryData);

      console.log("syncedCategories", syncedCategories);
      // TODO (important):
      // - save to SQLite
      // - update app state
      // - replace local category list
    } catch (err) {
      console.error("❌ Category sync failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <MainScreen>
      <Text>SettingScreen</Text>
      <Button
        title="delete category"
        onPress={deleteDategory}
        isLoading={loading}
      />

      <Button title="add category" onPress={addCategory} isLoading={loading} />

      <Button
        title="add categories to backend"
        onPress={addCategoriesToBackend}
        isLoading={loading}
      />
    </MainScreen>
  );
}
const styles = StyleSheet.create({});
