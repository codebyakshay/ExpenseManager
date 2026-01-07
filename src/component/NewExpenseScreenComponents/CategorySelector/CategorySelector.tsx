import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import CategoryChip from "./CategoryChip/CategoryChip";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { FlashList } from "@shopify/flash-list";
import { CategoryDataType } from "../../../types/categoryDataType";
import { fs, hp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { CategoryIconName } from "../../../constant/CATEGORYICONS";

interface CategorySelectorType {
  selectedCategory: number | undefined;
  setSelectedCategory: Dispatch<SetStateAction<number | undefined>>;
  label: string;
  categoryData: CategoryDataType[];
  isCategoryLoading: boolean;
}

export default function CategorySelector({
  selectedCategory,
  setSelectedCategory,
  label,
  categoryData,
  isCategoryLoading,
}: CategorySelectorType) {
  const isDark = useColorScheme() === "dark";

  if (isCategoryLoading) {
    return (
      <View style={styles.pickerBtnContainer}>
        <ActivityIndicator
          color={isDark ? color.dark.PrimaryText : color.light.PrimaryText}
        />
      </View>
    );
  }

  if (!categoryData || categoryData.length === 0) {
    return (
      <View style={styles.pickerBtnContainer}>
        <Text
          style={{
            color: isDark
              ? color.dark.SecondaryText
              : color.light.SecondaryText,
          }}
        >
          No categories available
        </Text>
      </View>
    );
  }

  return (
    <>
      <View style={styles.pickerBtnContainer}>
        <View style={styles.inputLabelContainer}>
          <Text
            style={[
              styles.inputLabelTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            {label}
          </Text>
        </View>

        <View>
          <FlatList
            horizontal
            data={categoryData}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CategoryChip
                id={item.id}
                categoryIcon={item.category_icon_name as CategoryIconName}
                categoryIconColor={item.category_color}
                categoryName={item.category_name}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 10,
            }}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  pickerBtnContainer: {
    width: "100%",
  },

  inputLabelContainer: {
    marginVertical: hp * 0.01,
  },
  inputLabelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 16,
  },
});
