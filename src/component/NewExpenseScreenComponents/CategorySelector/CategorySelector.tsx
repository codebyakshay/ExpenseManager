import { StyleSheet, Text, View } from "react-native";
import CategoryChip from "./CategoryChip/CategoryChip";

export default function CategorySelector() {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      <CategoryChip />
      <CategoryChip />

      <CategoryChip />

      <CategoryChip />
    </View>
  );
}

const styles = StyleSheet.create({});
