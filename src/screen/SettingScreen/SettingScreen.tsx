import { StyleSheet, Text, View } from "react-native";
import React from "react";
import MainScreen from "../../component/MainScreen/MainScreen";
import Button from "../../component/Button/Button";
import {
  createCategory,
  deleteAllCategories,
  getCategories,
} from "../../storage/categoryRepo";
import { categoryData } from "../../MockData/CATEGORY";

export default function SettingScreen() {
  async function deleteDategory() {
    await deleteAllCategories();
    console.log("deleted");
  }

  async function getCategory() {
    const result = await getCategories();

    console.log("result", result);
  }

  async function addCategory() {
    console.log("done2");
    await createCategory(categoryData);
    console.log("done1");
  }

  return (
    <MainScreen>
      <Text>SettingScreen</Text>

      <Button title="Delete category" onPress={deleteDategory} />

      <Button title="Get category" onPress={getCategory} />

      <Button title="Add category" onPress={addCategory} />
    </MainScreen>
  );
}

const styles = StyleSheet.create({});
