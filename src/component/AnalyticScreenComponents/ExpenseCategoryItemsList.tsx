import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ExpenseCategoryItem from "./ExpenseCategoryItem";
import { hp, sp } from "../../constant/RESPONSIVE";

export default function ExpenseCategoryItemsList({ topCategories }: any) {
  return (
    <View style={{ gap: 10, marginVertical: hp * 0.005 }}>
      {topCategories?.map((item: any, index: number) => (
        <ExpenseCategoryItem
          key={`cat-${item.category_id}-${index}`}
          IconName={item?.category_icon_name}
          IconColor={item?.category_color}
          categoryName={item?.category_name}
          totalAmount={item?.total_amount}
          totalTransactionCount={item?.transaction_count}
          percentage={item?.percentage}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({});
