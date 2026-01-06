import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ExpenseCategoryItem from "./ExpenseCategoryItem";
import { Utensils } from "lucide-react-native";
import { hp, sp } from "../../constant/RESPONSIVE";

export default function ExpenseCategoryItemsList() {
  return (
    <View style={{ gap: 10, marginVertical: hp * 0.005 }}>
      <ExpenseCategoryItem
        Icon={<Utensils color={"#00d5ffff"} size={sp * 6} />}
        IconColor={"#00d5ffff"}
        categoryName="Groceries"
        totalAmount={980}
        totalTransactionCount={24}
      />

      <ExpenseCategoryItem
        Icon={<Utensils color={"#ff0000ff"} size={sp * 6} />}
        IconColor={"#ff0000ff"}
        categoryName="Groceries"
        totalAmount={980}
        totalTransactionCount={24}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
